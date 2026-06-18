// Shared TypeScript interfaces for Validata

export interface TransactionRow {
  order_id: string;
  customer_name: string;
  phone: string;
  country_code: string;
  transaction_date: string;
  transaction_time: string;
  payment_mode: string;
  product_name: string;
  quantity: string;
  amount: string;
  [key: string]: string; // allow additional columns
}

export interface ValidationError {
  row: number;
  column: string;
  error: string;
}

export interface ProcessingResult {
  totalRows: number;
  validRows: number;
  invalidRows: number;
  duplicateRecords: number;
  processingTimeMs: number;
  cleanedData: TransactionRow[];
  errors: ValidationError[];
  fileName: string;
}

export interface CountryPhoneRule {
  length: number;
}

export type CountryPhoneRules = Record<string, CountryPhoneRule>;
