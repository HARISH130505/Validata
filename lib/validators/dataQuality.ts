import { TransactionRow, ValidationError } from "@/types";

export const MANDATORY_FIELDS: (keyof TransactionRow)[] = [
  "order_id",
  "customer_name",
  "phone",
  "country_code",
  "transaction_date",
  "transaction_time",
  "payment_mode",
  "product_name",
  "quantity",
  "amount",
];

export const VALID_PAYMENT_MODES = [
  "cash",
  "card",
  "upi",
  "online",
  "net banking",
  "credit card",
  "debit card",
  "wallet",
  "paynow",
];

export function checkMissingFields(
  row: TransactionRow,
  rowIndex: number
): ValidationError[] {
  const errors: ValidationError[] = [];
  for (const field of MANDATORY_FIELDS) {
    const val = row[field]?.trim();
    if (!val) {
      errors.push({
        row: rowIndex,
        column: field as string,
        error: `Missing mandatory field: ${field}`,
      });
    }
  }
  return errors;
}

export function checkNumericFields(
  row: TransactionRow,
  rowIndex: number
): ValidationError[] {
  const errors: ValidationError[] = [];

  const quantity = row.quantity?.trim();
  if (quantity !== undefined && quantity !== "") {
    const qty = parseFloat(quantity);
    if (isNaN(qty)) {
      errors.push({ row: rowIndex, column: "quantity", error: "Quantity must be a valid number" });
    } else if (qty < 0) {
      errors.push({ row: rowIndex, column: "quantity", error: "Quantity cannot be negative" });
    }
  }

  const amount = row.amount?.trim();
  if (amount !== undefined && amount !== "") {
    const amt = parseFloat(amount);
    if (isNaN(amt)) {
      errors.push({ row: rowIndex, column: "amount", error: "Amount must be a valid number" });
    } else if (amt < 0) {
      errors.push({ row: rowIndex, column: "amount", error: "Amount cannot be negative" });
    }
  }

  return errors;
}

export function checkPaymentMode(
  row: TransactionRow,
  rowIndex: number
): ValidationError[] {
  const mode = row.payment_mode?.trim().toLowerCase();
  if (mode && !VALID_PAYMENT_MODES.includes(mode)) {
    return [
      {
        row: rowIndex,
        column: "payment_mode",
        error: `Invalid payment mode "${row.payment_mode}". Valid: ${VALID_PAYMENT_MODES.join(", ")}`,
      },
    ];
  }
  return [];
}

export function isEmptyRow(row: TransactionRow): boolean {
  return MANDATORY_FIELDS.every((f) => !row[f]?.trim());
}
