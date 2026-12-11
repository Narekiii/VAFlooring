/**
 * Analytics events, pushed to the Google Tag Manager dataLayer (container GTM-PF89DGFP).
 * In GTM, create a GA4 Event tag per event name below with a Custom Event trigger, and mark
 * generate_lead (and optionally phone_click) as key events in GA4.
 *
 *   generate_lead    form ("estimate" | "contact"), project_type, product, shaw (true when about Shaw)
 *   ask_about_floor  product, shaw, page_path       (click on any "Ask about …" link)
 *   phone_click      page_path                      (click on a tel: link)
 *   email_click      page_path                      (click on a mailto: link)
 *
 * No personal details (names, emails, phone numbers) are ever sent.
 */

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, page_path: window.location.pathname, ...params });
}

/** "Shaw Floors – Paladin Plus (Luxury Vinyl Plank)" → true. */
export const isShaw = (s?: string | null) => !!s && /\bshaw\b/i.test(s);
