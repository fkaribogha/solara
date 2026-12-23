export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export const BUY_TEMPLATE_URL = 'https://wa.me/2348094567821?text=Hello%2C%20I%20would%20like%20to%20purchase%20the%20Solara%20Jewelry%20Template%20(%E2%82%A6450%2C000).';
export const STORE_EMAIL = 'hello@solara.com';
export const STORE_PHONE = '+234 809 456 7821';
export const STORE_ADDRESS = '24 Admiralty Way, Lekki Phase 1, Lagos, Nigeria.';