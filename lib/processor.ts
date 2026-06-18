import Papa from "papaparse";
import { TransactionRow, ValidationError, ProcessingResult } from "@/types";
import { validatePhone } from "./validators/phoneValidator";
import { validateDate } from "./validators/dateValidator";
import { validateTime } from "./validators/timeValidator";
import {
  checkMissingFields,
  checkNumericFields,
  checkPaymentMode,
  isEmptyRow,
} from "./validators/dataQuality";

export async function processCSV(
  file: File,
  onProgress?: (pct: number) => void
): Promise<ProcessingResult> {
  const startTime = performance.now();

  return new Promise((resolve, reject) => {
    Papa.parse<TransactionRow>(file, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (h) => h.trim().toLowerCase().replace(/\s+/g, "_"),
      complete(results) {
        try {
          const rows = results.data as TransactionRow[];
          const allErrors: ValidationError[] = [];
          const cleanedData: TransactionRow[] = [];
          const invalidRowIndices = new Set<number>();

          // Detect duplicate order_ids
          const orderIdMap = new Map<string, number[]>();
          rows.forEach((row, idx) => {
            const id = row.order_id?.trim();
            if (id) {
              if (!orderIdMap.has(id)) orderIdMap.set(id, []);
              orderIdMap.get(id)!.push(idx + 2); // +2: header row + 1-indexed
            }
          });

          const duplicateOrderIds = new Set<string>();
          let duplicateRecords = 0;
          for (const [id, lineNums] of orderIdMap.entries()) {
            if (lineNums.length > 1) {
              duplicateOrderIds.add(id);
              duplicateRecords += lineNums.length - 1;
            }
          }

          const total = rows.length;

          rows.forEach((row, idx) => {
            const rowNum = idx + 2; // 1-indexed with header
            const rowErrors: ValidationError[] = [];

            // Skip truly empty rows
            if (isEmptyRow(row)) {
              rowErrors.push({ row: rowNum, column: "all", error: "Empty row" });
              invalidRowIndices.add(idx);
              allErrors.push(...rowErrors);
              return;
            }

            // Missing fields
            rowErrors.push(...checkMissingFields(row, rowNum));

            // Phone validation
            const phoneResult = validatePhone(row.phone, row.country_code);
            if (!phoneResult.valid) {
              rowErrors.push({
                row: rowNum,
                column: "phone",
                error: phoneResult.error!,
              });
            }

            // Date validation
            const dateResult = validateDate(row.transaction_date);
            if (!dateResult.valid) {
              rowErrors.push({
                row: rowNum,
                column: "transaction_date",
                error: dateResult.error!,
              });
            }

            // Time validation
            const timeResult = validateTime(row.transaction_time);
            if (!timeResult.valid) {
              rowErrors.push({
                row: rowNum,
                column: "transaction_time",
                error: timeResult.error!,
              });
            }

            // Numeric checks
            rowErrors.push(...checkNumericFields(row, rowNum));

            // Payment mode
            rowErrors.push(...checkPaymentMode(row, rowNum));

            // Duplicate order_id
            const orderId = row.order_id?.trim();
            if (orderId && duplicateOrderIds.has(orderId)) {
              const occurrences = orderIdMap.get(orderId)!;
              if (occurrences.indexOf(rowNum) > 0) {
                rowErrors.push({
                  row: rowNum,
                  column: "order_id",
                  error: `Duplicate order_id "${orderId}"`,
                });
              }
            }

            if (rowErrors.length > 0) {
              invalidRowIndices.add(idx);
              allErrors.push(...rowErrors);
            }

            if (onProgress) {
              onProgress(Math.round(((idx + 1) / total) * 100));
            }
          });

          // Build cleaned data (only rows with no errors)
          rows.forEach((row, idx) => {
            if (!invalidRowIndices.has(idx)) {
              cleanedData.push(row);
            }
          });

          const endTime = performance.now();

          resolve({
            totalRows: total,
            validRows: cleanedData.length,
            invalidRows: invalidRowIndices.size,
            duplicateRecords,
            processingTimeMs: Math.round(endTime - startTime),
            cleanedData,
            errors: allErrors,
            fileName: file.name,
          });
        } catch (err) {
          reject(err);
        }
      },
      error(err) {
        reject(new Error(`CSV parse error: ${err.message}`));
      },
    });
  });
}
