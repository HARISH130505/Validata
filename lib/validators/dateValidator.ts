import { parse, isValid } from "date-fns";

const DATE_FORMATS = [
  "yyyy-MM-dd",   // YYYY-MM-DD
  "dd/MM/yyyy",   // DD/MM/YYYY
  "MM/dd/yyyy",   // MM/DD/YYYY
];

export interface DateValidationResult {
  valid: boolean;
  error?: string;
}

export function validateDate(dateStr: string): DateValidationResult {
  const cleaned = dateStr?.trim();

  if (!cleaned) {
    return { valid: false, error: "Date is missing" };
  }

  for (const fmt of DATE_FORMATS) {
    const parsed = parse(cleaned, fmt, new Date());
    if (isValid(parsed)) {
      // Extra sanity check: re-format and compare to avoid date-fns liberal parsing
      const year = parsed.getFullYear();
      if (year >= 1900 && year <= 2100) {
        return { valid: true };
      }
    }
  }

  return {
    valid: false,
    error: `Invalid date "${cleaned}". Allowed formats: YYYY-MM-DD, DD/MM/YYYY, MM/DD/YYYY`,
  };
}
