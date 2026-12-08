export interface ContactInput {
  name: string;
  contact: string;
  message: string;
}

export type ContactValidationErrors = Partial<
  Record<"name" | "contact" | "message", string>
>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Accepts a valid email address or a 8–15 digit phone number (with formatting characters).
 */
export function isValidContactDetail(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed.length < 5 || trimmed.length > 120) return false;
  if (EMAIL_RE.test(trimmed)) return true;

  if (!/^[+\d\s().-]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15;
}

export function validateContactInput(
  input: ContactInput,
  messages?: {
    nameShort?: string;
    nameLong?: string;
    contactInvalid?: string;
    contactLong?: string;
    messageShort?: string;
    messageLong?: string;
  }
): ContactValidationErrors {
  const errors: ContactValidationErrors = {};
  const name = input.name.trim();
  const contact = input.contact.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name =
      messages?.nameShort ?? "Please enter your name (at least 2 characters).";
  } else if (name.length > 80) {
    errors.name =
      messages?.nameLong ?? "Name must be 80 characters or fewer.";
  }

  if (contact.length > 120) {
    errors.contact =
      messages?.contactLong ??
      "Contact detail must be 120 characters or fewer.";
  } else if (!isValidContactDetail(contact)) {
    errors.contact =
      messages?.contactInvalid ??
      "Please enter a valid phone number (8–15 digits) or email address.";
  }

  if (message.length < 10) {
    errors.message =
      messages?.messageShort ??
      "Please add a short note about your requirement (at least 10 characters).";
  } else if (message.length > 1200) {
    errors.message =
      messages?.messageLong ?? "Message must be 1200 characters or fewer.";
  }

  return errors;
}
