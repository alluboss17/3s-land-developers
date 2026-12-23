/**
 * Single source of truth for business details used across the site.
 * Update contact information here and every page, the footer and the
 * structured data pick it up automatically.
 */

export const SITE_URL = 'https://www.3slanddevelopers.com';
export const SITE_NAME = '3S Land Developers';

export const CONTACT_EMAIL = 'info@3slanddevelopers.com';

export const OFFICE_ADDRESS =
  'Ati Bazar, Keraniganj Model, Dhaka-1312, Bangladesh';

export type PhoneNumber = {
  /** Human-readable format shown on screen. */
  display: string;
  /** International format used for tel: links. */
  tel: string;
  /** Whether this number is available on WhatsApp. */
  whatsapp: boolean;
};

export const PHONE_NUMBERS: readonly PhoneNumber[] = [
  { display: '+880 1835-105772', tel: '+8801835105772', whatsapp: true },
  { display: '+880 1923-418234', tel: '+8801923418234', whatsapp: false },
  { display: '+880 1832-111333', tel: '+8801832111333', whatsapp: true },
];

/** Number that receives general website enquiries on WhatsApp. */
export const PRIMARY_PHONE = PHONE_NUMBERS[0];

/** Builds a WhatsApp link for a number (defaults to the primary line). */
export function whatsappUrl(
  message?: string,
  phone: PhoneNumber = PRIMARY_PHONE
): string {
  const base = `https://wa.me/${phone.tel.replace('+', '')}`;

  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
