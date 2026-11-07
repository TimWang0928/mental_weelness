import { Snapshot } from "./model";
export function csvCell(input: unknown): string {
  let text = String(input ?? "");
  if (/^[\s]*[=+@-]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}
export function toCSV(data: Snapshot, includeJournal: boolean): string {
  const rows: unknown[][] = [
    [
      "type",
      "date",
      "mood_1_to_5",
      "stress_1_to_5",
      "sleep_hours",
      "activity",
      "journal_text",
      "entry_source",
    ],
  ];
  for (const r of data.checkIns)
    rows.push([
      "check-in",
      r.date,
      r.mood,
      r.stress,
      r.sleepHours,
      r.activity,
      "",
      r.demo ? "sample" : "personal",
    ]);
  if (includeJournal)
    for (const r of data.journals)
      rows.push([
        "journal",
        r.date,
        "",
        "",
        "",
        "",
        r.text,
        r.demo ? "sample" : "personal",
      ]);
  return "\uFEFF" + rows.map((row) => row.map(csvCell).join(",")).join("\r\n");
}
export function escapeHTML(text: unknown): string {
  return String(text ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );
}
export function toHTML(data: Snapshot, includeJournal: boolean): string {
  const e = escapeHTML;
  return `<!doctype html><html><head><meta charset="utf-8"><style>body{font:14px Helvetica,Arial,sans-serif;color:#223b35;padding:28px}h1{font-size:28px}table{width:100%;border-collapse:collapse}th,td{text-align:left;border-bottom:1px solid #ccc;padding:9px}tr{break-inside:avoid}article{white-space:pre-wrap;overflow-wrap:anywhere;break-inside:avoid}small{color:#53645f}</style></head><body><h1>Mental Wellness — Personal reflection</h1><p>Personal reflection records. For reflection only; no diagnosis or clinical assessment.</p><p>${data.checkIns.length} check-ins · Journals ${includeJournal ? "included" : "excluded"} · Exported ${e(new Date().toISOString())}</p><table><thead><tr><th>Date</th><th>Mood /5</th><th>Stress /5</th><th>Sleep h</th><th>Activity</th><th>Source</th></tr></thead><tbody>${data.checkIns.map((r) => `<tr><td>${e(r.date)}</td><td>${r.mood}</td><td>${e(r.stress)}</td><td>${e(r.sleepHours)}</td><td>${e(r.activity)}</td><td>${r.demo ? "Sample" : "Personal"}</td></tr>`).join("")}</tbody></table>${includeJournal ? "<h2>Journal</h2>" + data.journals.map((r) => `<h3>${e(r.date)}</h3><article>${e(r.text)}</article>${r.demo ? "<small>Sample entry</small>" : ""}`).join("") : ""}<p><small>You chose to export this file. Manage any saved or shared copies separately from the app.</small></p></body></html>`;
}
