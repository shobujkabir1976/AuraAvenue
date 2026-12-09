export const DEFAULT_WHATSAPP_NUMBER = "+880 1711-004821";

export function extractWhatsAppDigits(
  whatsappNumber?: string,
  aboutPhone?: string
): string {
  const candidate = whatsappNumber?.trim() || aboutPhone?.trim() || DEFAULT_WHATSAPP_NUMBER;
  const digits = candidate.replace(/\D/g, "");
  if (digits.length >= 10 && digits.length <= 15) {
    if (digits.startsWith("01") && digits.length === 11) {
      return `88${digits}`;
    }
    return digits;
  }
  return DEFAULT_WHATSAPP_NUMBER.replace(/\D/g, "");
}

export function getDisplayWhatsAppNumber(
  whatsappNumber?: string,
  aboutPhone?: string
): string {
  const raw = whatsappNumber?.trim();
  if (raw) return raw;
  const match = aboutPhone?.match(/\+?\d[\d\s\-]{7,18}/);
  if (match) return match[0].trim();
  return DEFAULT_WHATSAPP_NUMBER;
}

export function buildWhatsAppUrl(
  whatsappNumber?: string,
  aboutPhone?: string,
  message?: string
): string {
  const digits = extractWhatsAppDigits(whatsappNumber, aboutPhone);
  const textParam = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${textParam}`;
}

export function buildTelUrl(
  whatsappNumber?: string,
  aboutPhone?: string
): string {
  const digits = extractWhatsAppDigits(whatsappNumber, aboutPhone);
  return `tel:+${digits}`;
}
