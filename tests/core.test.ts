import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Database, Repository, Value } from "../src/lib/repository";
import {
  dayKey,
  daysBack,
  emptySnapshot,
  validateCheckIn,
} from "../src/lib/model";
import { fixture } from "./fixtures";
import { weeklyInsights } from "../src/lib/insights";
import { csvCell, toCSV, toHTML } from "../src/lib/format-export";
function connect(path = ":memory:") {
  const db = new DatabaseSync(path);
  const adapter: Database = {
    async execAsync(sql) {
      db.exec(sql);
    },
    async runAsync(sql, ...values: Value[]) {
      return db.prepare(sql).run(...values);
    },
    async getAllAsync<T>(sql: string, ...values: Value[]) {
      return db.prepare(sql).all(...values) as T[];
    },
  };
  return { repo: new Repository(adapter), close: () => db.close() };
}
test("consent gates entries; reopening retains records; same date updates atomically", async () => {
  const dir = mkdtempSync(join(tmpdir(), "wellness-"));
  const file = join(dir, "test.db");
  let connection = connect(file);
  try {
    await connection.repo.initialize();
    const row = { ...fixture()[0], demo: 0 };
    await assert.rejects(connection.repo.saveCheckIn(row), /consent/);
    await connection.repo.consent(true, true);
    await connection.repo.saveCheckIn(row);
    await connection.repo.saveCheckIn({ ...row, mood: 5 });
    await connection.repo.saveJournal({
      id: "j1",
      date: row.date,
      text: "I'm reflecting",
      demo: 0,
      updatedAt: new Date().toISOString(),
    });
    connection.close();
    connection = connect(file);
    await connection.repo.initialize();
    const state = await connection.repo.snapshot();
    assert.equal(state.accepted, true);
    assert.equal(state.checkIns.length, 1);
    assert.equal(state.checkIns[0].mood, 5);
    assert.equal(state.journals[0].text, "I'm reflecting");
  } finally {
    connection.close();
    rmSync(dir, { recursive: true, force: true });
  }
});
test("invalid values do not change existing check-ins", async () => {
  const { repo, close } = connect();
  try {
    await repo.initialize();
    await repo.consent(true, true);
    const row = fixture()[0];
    await repo.saveCheckIn(row);
    for (const change of [
      { mood: 0 },
      { stress: 8 },
      { sleepHours: NaN },
      { sleepHours: 25 },
      { date: "2026-02-30" },
    ])
      await assert.rejects(repo.saveCheckIn({ ...row, ...change }));
    assert.equal((await repo.snapshot()).checkIns.length, 1);
    assert.doesNotThrow(() =>
      validateCheckIn({ ...row, sleepHours: 0, stress: null }),
    );
  } finally {
    close();
  }
});
test("deletion removes entries, consent history and settings and persists after restart", async () => {
  const dir = mkdtempSync(join(tmpdir(), "wellness-"));
  const path = join(dir, "delete.db");
  let connection = connect(path);
  try {
    await connection.repo.initialize();
    await connection.repo.consent(true, false);
    for (const row of fixture()) await connection.repo.saveCheckIn(row);
    await connection.repo.saveJournal({
      id: "j",
      date: dayKey(),
      text: "Fictional reflection",
      demo: 0,
      updatedAt: new Date().toISOString(),
    });
    await connection.repo.deleteAll();
    connection.close();
    connection = connect(path);
    await connection.repo.initialize();
    assert.deepEqual(await connection.repo.snapshot(), emptySnapshot);
    await assert.rejects(connection.repo.saveCheckIn(fixture()[0]), /consent/);
  } finally {
    connection.close();
    rmSync(dir, { recursive: true, force: true });
  }
});
test("journal editing keeps one entry and delete affects only selected journal", async () => {
  const { repo, close } = connect();
  try {
    await repo.initialize();
    await repo.consent(true, true);
    const row = {
      id: "a",
      date: dayKey(),
      text: "Original",
      updatedAt: new Date().toISOString(),
      demo: 0,
    };
    await repo.saveJournal(row);
    await repo.saveJournal({ ...row, id: "b" });
    await repo.saveJournal({ ...row, text: "Edited" });
    assert.equal((await repo.snapshot()).journals.length, 2);
    await repo.deleteJournal("b");
    assert.equal((await repo.snapshot()).journals[0].text, "Edited");
    await assert.rejects(repo.saveJournal({ ...row, text: "   " }));
  } finally {
    close();
  }
});
test("insights only use current seven days and cite every included mood value", () => {
  const today = new Date(2026, 10, 4, 12);
  const rows = fixture(today);
  const result = weeklyInsights(rows, true, today);
  assert.equal(result[0].evidence.length, 7);
  const week = rows.slice(-7);
  for (const row of week)
    assert.ok(result[0].evidence.includes(`${row.date}: mood ${row.mood}/5`));
  assert.ok(
    result[0].text.includes(
      (week.reduce((s, r) => s + r.mood, 0) / 7).toFixed(1),
    ),
  );
  assert.deepEqual(weeklyInsights(rows, false, today), []);
  assert.match(
    weeklyInsights(rows.slice(0, 2), true, today)[0].text,
    /three different days/,
  );
});
test("optional missing sleep is excluded and sleep zero is retained", () => {
  const today = new Date();
  const rows = fixture(today)
    .slice(-3)
    .map((r) => ({ ...r, sleepHours: 0 }));
  assert.match(weeklyInsights(rows, true, today)[1].text, /0.0 hours/);
  assert.equal(
    weeklyInsights(
      rows.map((r) => ({ ...r, sleepHours: null })),
      true,
      today,
    ).length,
    1,
  );
});
test("calendar dates stay unique through DST and year boundaries", () => {
  const dates = daysBack(14, new Date(2026, 10, 4, 12));
  assert.equal(new Set(dates).size, 14);
  assert.equal(dates.at(-1), "2026-11-04");
  assert.deepEqual(daysBack(3, new Date(2027, 0, 1, 12)), [
    "2026-12-30",
    "2026-12-31",
    "2027-01-01",
  ]);
});
test("export excludes journal by default and escapes spreadsheet formulas and HTML", () => {
  const data = {
    ...emptySnapshot,
    checkIns: fixture(),
    journals: [
      {
        id: "1",
        date: dayKey(),
        text: '=HYPERLINK("x")\n<script>alert(1)</script>',
        updatedAt: "",
        demo: 0,
      },
    ],
  };
  assert.ok(!toCSV(data, false).includes("HYPERLINK"));
  assert.ok(!toHTML(data, false).includes("HYPERLINK"));
  assert.ok(toCSV(data, true).includes("'=HYPERLINK"));
  assert.ok(toHTML(data, true).includes("&lt;script&gt;"));
  assert.ok(!toHTML(data, true).includes("<script>"));
  assert.equal(csvCell("  =1+1"), '"\'  =1+1"');
  assert.equal(csvCell('a,"b"'), '"a,""b"""');
});
