export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export const BUY_TEMPLATE_URL = 'https://wa.me/2348153691027?text=Hello%2C%20I%20would%20like%20you%20to%20build%20an%20online%20shop%20for%20my%20brand%20with%20the%20Solara%20Jewelries%20template%20(%E2%82%A6450%2C000).';
export const STORE_EMAIL = 'hello@solara.com';
export const STORE_PHONE = '+234 809 456 7821';
export const STORE_ADDRESS = '24 Admiralty Way, Lekki Phase 1, Lagos, Nigeria.';