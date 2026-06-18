import JSZip from "jszip";
import Papa from "papaparse";
import { TransactionRow } from "@/types";

const CHUNK_SIZE = 1000;

export function chunkRows(rows: TransactionRow[]): TransactionRow[][] {
  const chunks: TransactionRow[][] = [];
  for (let i = 0; i < rows.length; i += CHUNK_SIZE) {
    chunks.push(rows.slice(i, i + CHUNK_SIZE));
  }
  return chunks;
}

export async function generateChunksZip(rows: TransactionRow[]): Promise<Blob> {
  const zip = new JSZip();
  const chunks = chunkRows(rows);

  chunks.forEach((chunk, idx) => {
    const csvContent = Papa.unparse(chunk, { header: true });
    zip.file(`chunk_${idx + 1}.csv`, csvContent);
  });

  return await zip.generateAsync({ type: "blob", compression: "DEFLATE" });
}

export function needsChunking(rowCount: number): boolean {
  return rowCount > CHUNK_SIZE;
}
