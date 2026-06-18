import Papa from "papaparse";
import { TransactionRow, ValidationError } from "@/types";

export function generateCleanedCSV(rows: TransactionRow[]): string {
  return Papa.unparse(rows, { header: true });
}

export function generateErrorReportCSV(errors: ValidationError[]): string {
  return Papa.unparse(
    errors.map((e) => ({ row: e.row, column: e.column, error: e.error })),
    { header: true }
  );
}

export function downloadBlob(content: string, filename: string, mimeType = "text/csv") {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function downloadBlobData(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
