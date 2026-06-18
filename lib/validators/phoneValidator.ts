import { CountryPhoneRules } from "@/types";

export const COUNTRY_PHONE_RULES: CountryPhoneRules = {
  IN: { length: 10 },
  SG: { length: 8 },
  US: { length: 10 },
  GB: { length: 10 },
  AU: { length: 9 },
  CA: { length: 10 },
  AE: { length: 9 },
  MY: { length: 9 },
  PH: { length: 10 },
  ID: { length: 10 },
};

export interface PhoneValidationResult {
  valid: boolean;
  error?: string;
}

export function validatePhone(
  phone: string,
  countryCode: string
): PhoneValidationResult {
  const normalizedCode = countryCode?.trim().toUpperCase();

  if (!normalizedCode) {
    return { valid: false, error: "Country code is missing" };
  }

  const rule = COUNTRY_PHONE_RULES[normalizedCode];
  if (!rule) {
    return {
      valid: false,
      error: `Unsupported country code: ${normalizedCode}`,
    };
  }

  const cleaned = phone?.trim() ?? "";

  if (!cleaned) {
    return { valid: false, error: "Phone number is missing" };
  }

  if (!/^\d+$/.test(cleaned)) {
    return { valid: false, error: "Phone must contain digits only" };
  }

  if (cleaned.length !== rule.length) {
    return {
      valid: false,
      error: `Phone must be ${rule.length} digits for ${normalizedCode} (got ${cleaned.length})`,
    };
  }

  return { valid: true };
}
