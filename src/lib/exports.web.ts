import { Snapshot } from "./model";
import { toCSV, toHTML } from "./format-export";
export async function cleanupExports() {}
export async function exportData(
  data: Snapshot,
  format: "csv" | "pdf",
  journals: boolean,
) {
  if (format === "csv") {
    const url = URL.createObjectURL(
      new Blob([toCSV(data, journals)], { type: "text/csv;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "wellness.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } else {
    const win = window.open("", "_blank");
    if (!win) throw new Error("Allow popups to print or save your PDF.");
    win.document.write(toHTML(data, journals));
    win.document.close();
    win.focus();
    win.print();
  }
}
