// Validates HH:mm and HH:mm:ss time formats

export interface TimeValidationResult {
  valid: boolean;
  error?: string;
}

const TIME_REGEX = /^([01]\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?$/;

export function validateTime(timeStr: string): TimeValidationResult {
  const cleaned = timeStr?.trim();

  if (!cleaned) {
    return { valid: false, error: "Time is missing" };
  }

  if (!TIME_REGEX.test(cleaned)) {
    return {
      valid: false,
      error: `Invalid time "${cleaned}". Allowed formats: HH:mm or HH:mm:ss`,
    };
  }

  return { valid: true };
}
