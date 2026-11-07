import { Directory, File, Paths } from "expo-file-system";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";
import { Snapshot } from "./model";
import { toCSV, toHTML } from "./format-export";
const directory = () => new Directory(Paths.cache, "wellness-exports");
export async function cleanupExports() {
  const dir = directory();
  if (dir.exists) await dir.delete();
}
export async function exportData(
  data: Snapshot,
  format: "csv" | "pdf",
  journals: boolean,
) {
  if (!(await Sharing.isAvailableAsync()))
    throw new Error("File sharing is unavailable on this device.");
  const dir = directory();
  await dir.create({ idempotent: true, intermediates: true });
  let file: File | undefined;
  try {
    const target = new File(dir, `wellness-${Date.now()}.${format}`);
    if (format === "csv") {
      file = target;
      await target.write(toCSV(data, journals));
    } else {
      const result = await Print.printToFileAsync({
        html: toHTML(data, journals),
      });
      file = new File(result.uri);
      await file.move(target);
    }
    await Sharing.shareAsync(file.uri, {
      mimeType: format === "csv" ? "text/csv" : "application/pdf",
      UTI:
        format === "csv"
          ? "public.comma-separated-values-text"
          : "com.adobe.pdf",
    });
  } finally {
    if (file?.exists) await file.delete();
  }
}
