// Loads the analytics tools. Kept outside React so it runs once per page load.
// - Cloudflare Web Analytics: cookie-free, so it loads for everyone. "spa": true counts route changes.
// - Google Analytics 4: sets cookies, so it loads only after the visitor allows it (see CookieNotice).
//   Page changes inside the app are picked up by GA4's enhanced measurement ("page changes based on
//   browser history events"), which is on by default for a web data stream.

const CONSENT_KEY = "analytics-consent"; // "granted" | "denied"

const addScript = (src, attrs = {}) => {
  const el = document.createElement("script");
  el.defer = true;
  el.src = src;
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  document.head.appendChild(el);
};

export const readConsent = () => {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return null; // storage blocked: treat as "not asked yet" for this visit
  }
};

const saveConsent = (value) => {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
};

let gaLoaded = false;

const loadGoogleAnalytics = (id) => {
  if (!id || gaLoaded) return;
  gaLoaded = true;
  window[`ga-disable-${id}`] = false;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments); // gtag needs the arguments object itself, not an array
  };
  window.gtag("js", new Date());
  window.gtag("config", id, { anonymize_ip: true });
  addScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`);
};

// Stop GA and remove its cookies when someone takes consent back.
const stopGoogleAnalytics = (id) => {
  if (!id) return;
  window[`ga-disable-${id}`] = true;
  const host = window.location.hostname;
  for (const name of document.cookie.split(";").map((c) => c.split("=")[0].trim())) {
    if (!name.startsWith("_ga")) continue;
    for (const domain of ["", `; domain=${host}`, `; domain=.${host.replace(/^www\./, "")}`]) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    }
  }
};

export const setConsent = (value, gaId) => {
  saveConsent(value);
  if (value === "granted") loadGoogleAnalytics(gaId);
  else stopGoogleAnalytics(gaId);
};

export const startAnalytics = ({ ga4, cloudflare }) => {
  if (cloudflare) {
    addScript("https://static.cloudflareinsights.com/beacon.min.js", {
      "data-cf-beacon": JSON.stringify({ token: cloudflare, spa: true }),
    });
  }
  if (ga4 && readConsent() === "granted") loadGoogleAnalytics(ga4);
};
