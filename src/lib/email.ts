const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const INVALID_EMAIL_MESSAGE = "Enter a valid email address.";

export function isValidEmail(value: string) {
  return EMAIL_PATTERN.test(value.trim());
}
