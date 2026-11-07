import {
  CheckIn,
  Consent,
  Journal,
  Snapshot,
  uid,
  validateCheckIn,
} from "./model";
export type Value = string | number | null;
export interface Database {
  execAsync(sql: string): Promise<void>;
  runAsync(sql: string, ...params: Value[]): Promise<unknown>;
  getAllAsync<T>(sql: string, ...params: Value[]): Promise<T[]>;
}
export class Repository {
  private pending: Promise<unknown> = Promise.resolve();
  constructor(private db: Database) {}
  private queue<T>(operation: () => Promise<T>): Promise<T> {
    const next = this.pending.then(operation);
    this.pending = next.catch(() => undefined);
    return next;
  }
  async initialize() {
    await this.db.execAsync(
      "PRAGMA secure_delete = ON; PRAGMA foreign_keys = ON;",
    );
    const version = await this.db.getAllAsync<{ user_version: number }>(
      "PRAGMA user_version",
    );
    if (version[0].user_version > 1)
      throw new Error(
        "This database needs a newer app version. Your data has been kept.",
      );
    await this.transaction(async () => {
      await this.db.execAsync(`
        CREATE TABLE IF NOT EXISTS check_ins (date TEXT PRIMARY KEY, mood INTEGER NOT NULL CHECK(mood BETWEEN 1 AND 5), stress INTEGER CHECK(stress BETWEEN 1 AND 5), sleepHours REAL CHECK(sleepHours BETWEEN 0 AND 24), activity TEXT NOT NULL, updatedAt TEXT NOT NULL, demo INTEGER NOT NULL DEFAULT 0);
        CREATE TABLE IF NOT EXISTS journals (id TEXT PRIMARY KEY, date TEXT NOT NULL, text TEXT NOT NULL, updatedAt TEXT NOT NULL, demo INTEGER NOT NULL DEFAULT 0);
        CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value INTEGER NOT NULL);
        CREATE TABLE IF NOT EXISTS consent_events (id TEXT PRIMARY KEY, timestamp TEXT NOT NULL, purpose TEXT NOT NULL, decision INTEGER NOT NULL);
        PRAGMA user_version = 1;`);
    });
  }
  private async transaction(action: () => Promise<void>) {
    await this.db.execAsync("BEGIN IMMEDIATE");
    try {
      await action();
      await this.db.execAsync("COMMIT");
    } catch (error) {
      await this.db.execAsync("ROLLBACK");
      throw error;
    }
  }
  async snapshot(): Promise<Snapshot> {
    await this.pending;
    const checkIns = await this.db.getAllAsync<CheckIn>(
      "SELECT * FROM check_ins ORDER BY date",
    );
    const journals = await this.db.getAllAsync<Journal>(
      "SELECT * FROM journals ORDER BY updatedAt DESC",
    );
    const consent = await this.db.getAllAsync<Consent>(
      "SELECT * FROM consent_events ORDER BY rowid",
    );
    const settings = await this.db.getAllAsync<{ key: string; value: number }>(
      "SELECT * FROM settings",
    );
    const find = (key: string, fallback: boolean) =>
      settings.find((s) => s.key === key)?.value === undefined
        ? fallback
        : settings.find((s) => s.key === key)!.value === 1;
    return {
      checkIns,
      journals,
      consent,
      accepted: find("accepted", false),
      summaries: find("summaries", true),
    };
  }
  private async set(key: string, value: boolean) {
    await this.db.runAsync(
      "INSERT OR REPLACE INTO settings VALUES (?, ?)",
      key,
      Number(value),
    );
  }
  private async requireConsent() {
    const rows = await this.db.getAllAsync<{ value: number }>(
      "SELECT value FROM settings WHERE key='accepted'",
    );
    if (rows[0]?.value !== 1)
      throw new Error("Accept local storage consent before saving entries.");
  }
  consent(accepted: boolean, summaries: boolean) {
    return this.queue(() =>
      this.transaction(async () => {
        await this.set("accepted", accepted);
        await this.set("summaries", summaries);
        for (const [purpose, decision] of [
          ["local-storage-v1", accepted],
          ["rule-summaries-v1", summaries],
        ] as const) {
          await this.db.runAsync(
            "INSERT INTO consent_events VALUES (?, ?, ?, ?)",
            uid(),
            new Date().toISOString(),
            purpose,
            Number(decision),
          );
        }
      }),
    );
  }
  async writeCheckIn(row: CheckIn) {
    await this.db.runAsync(
      "INSERT OR REPLACE INTO check_ins VALUES (?, ?, ?, ?, ?, ?, ?)",
      row.date,
      row.mood,
      row.stress,
      row.sleepHours,
      row.activity,
      row.updatedAt,
      row.demo,
    );
  }
  saveCheckIn(row: CheckIn) {
    return this.queue(async () => {
      await this.requireConsent();
      validateCheckIn(row);
      await this.writeCheckIn({ ...row, demo: 0 });
    });
  }
  saveJournal(row: Journal) {
    return this.queue(async () => {
      await this.requireConsent();
      const text = row.text.trim();
      if (!text || text.length > 4000)
        throw new Error("Write between 1 and 4,000 characters.");
      await this.db.runAsync(
        "INSERT OR REPLACE INTO journals VALUES (?, ?, ?, ?, ?)",
        row.id,
        row.date,
        text,
        row.updatedAt,
        0,
      );
    });
  }
  deleteJournal(id: string) {
    return this.queue(() =>
      this.db.runAsync("DELETE FROM journals WHERE id=?", id),
    );
  }
  deleteAll() {
    return this.queue(async () => {
      await this.transaction(async () => {
        await this.db.execAsync(
          "DELETE FROM check_ins; DELETE FROM journals; DELETE FROM settings; DELETE FROM consent_events;",
        );
      });
      await this.db.execAsync("VACUUM");
    });
  }
}
