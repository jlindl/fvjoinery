/**
 * Google Analytics 4 helpers. The tag is loaded by <GoogleAnalytics /> in the
 * root layout; these helpers are safe to call before it loads (calls queue in
 * dataLayer) and on the server (they no-op).
 *
 * The Measurement ID is public by design, so it is safe to default here. Set
 * NEXT_PUBLIC_GA_ID in Vercel to override it per environment.
 */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-74P3E44BLD";

/** localStorage key holding the visitor's cookie choice: "granted" | "denied". */
export const CONSENT_KEY = "cookie-consent";

/** Fired on window after a choice is saved. */
export const CONSENT_CHANGE_EVENT = "cookie-consent-change";
/** Fire on window to reopen the banner (used by the footer link). */
export const CONSENT_OPEN_EVENT = "cookie-consent-open";

type GtagParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Send a GA4 event, e.g. track("generate_lead", { form: "quote" }). */
export function track(event: string, params: GtagParams = {}) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", event, params);
}

/**
 * Apply a consent choice to GA (Consent Mode v2) and remember it. This site
 * runs analytics only, so the three advertising signals stay "denied"
 * whatever the visitor chooses.
 */
export function setConsent(choice: "granted" | "denied") {
  try {
    window.localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    /* storage blocked: the choice still applies for this page view */
  }
  window.gtag?.("consent", "update", {
    analytics_storage: choice,
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
}
