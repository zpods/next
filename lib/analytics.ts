import { sendGTMEvent } from "@next/third-parties/google";

/**
 * Typowane zdarzenia wysyłane do dataLayer.
 * W GTM tworzysz dla nich wyzwalacz "Zdarzenie niestandardowe" i tag "Zdarzenie GA4".
 * generate_lead to zalecane zdarzenie GA4 — oznacz je w GA4 jako kluczowe.
 *
 * Nigdy nie wysyłaj tu danych osobowych (e-mail, telefon) — zabrania tego regulamin GA4.
 */
export type LeadType = "b2b" | "b2c" | "general";

export type AnalyticsEvent =
  | { event: "cta_click"; cta_location: string; cta_text: string }
  | { event: "generate_lead"; lead_type: LeadType; method: "email"; cta_location: string };

export function track(data: AnalyticsEvent): void {
  if (typeof window === "undefined") return;
  sendGTMEvent(data);
}

export type ConsentState = {
  analytics_storage: "granted" | "denied";
  ad_storage: "granted" | "denied";
  ad_user_data: "granted" | "denied";
  ad_personalization: "granted" | "denied";
};

export const CONSENT_STORAGE_KEY = "consent_v1";

// window.dataLayer jest zadeklarowany globalnie przez @next/third-parties.

/** gtag() musi pushować obiekt `arguments` — tylko tak Consent Mode rozpozna komendę. */
function gtag(..._args: unknown[]): void {
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

export function updateConsent(state: ConsentState): void {
  gtag("consent", "update", state);
  localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(state));
  sendGTMEvent({ event: "consent_update" });
}

/**
 * Skrypt wykonywany w <head> PRZED załadowaniem GTM:
 * ustawia domyślną zgodę (Consent Mode v2 — odmowa) i odtwarza zapisany wybór.
 */
export const consentDefaultScript = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  wait_for_update: 500
});
try {
  var saved = JSON.parse(localStorage.getItem('${CONSENT_STORAGE_KEY}'));
  if (saved) gtag('consent', 'update', saved);
} catch (e) {}
`;
