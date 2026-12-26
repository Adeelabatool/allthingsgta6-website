/**
 * Google Tag Manager, loaded only after the visitor agrees.
 *
 * The container already holds the GA4 property below, so the property must not
 * be added a second time: that would count every visit twice. GA4_ID is only
 * used to switch measuring off again. With GTM_ID empty nothing here runs: no
 * banner, no script, no cookies.
 */
export const GTM_ID: string = "GTM-W3JQL4BD";
const GA4_ID = "G-6WNFM2H8QX";

const KEY = "atg6-cookie-choice";
export type CookieChoice = "accepted" | "declined";

declare global {
  interface Window {
    dataLayer?: unknown[];
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

/** The saved choice, or null when the visitor hasn't answered yet. */
export function readChoice(): CookieChoice | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "accepted" || v === "declined" ? v : null;
  } catch {
    return null;
  }
}

export function saveChoice(choice: CookieChoice) {
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    // Private windows can block storage. The choice then lasts for this visit.
  }
}

export function startAnalytics() {
  if (!GTM_ID) return;
  window[`ga-disable-${GA4_ID}`] = false;
  if (document.getElementById("gtm")) return;
  window.dataLayer = window.dataLayer ?? [];
  // gtag reads the live `arguments` object, so this can't be an arrow function.
  function gtag(..._args: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  }
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
  gtag("js", new Date());
  const s = document.createElement("script");
  s.id = "gtm";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(s);
}

/** Stops measuring and removes the cookies Google Analytics has set. */
export function stopAnalytics() {
  if (!GTM_ID) return;
  window[`ga-disable-${GA4_ID}`] = true;
  const domain = location.hostname.replace(/^www\./, "");
  for (const c of document.cookie.split(";")) {
    const name = c.split("=")[0].trim();
    if (!name.startsWith("_ga")) continue;
    for (const d of ["", `; domain=${domain}`, `; domain=.${domain}`]) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`;
    }
  }
}
