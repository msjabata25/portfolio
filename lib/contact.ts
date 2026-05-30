const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string) {
  return EMAIL_REGEX.test(email.trim());
}

export function sanitizeContactInput(value: string, maxLength: number) {
  return value.trim().slice(0, maxLength);
}
