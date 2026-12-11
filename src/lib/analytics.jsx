// Loads Cloudflare Web Analytics: cookie-free, so no consent notice is needed.
// "spa": true makes it count page changes inside the app (home ↔ project pages).
export const startAnalytics = ({ cloudflare }) => {
  if (!cloudflare) return;
  const el = document.createElement("script");
  el.defer = true;
  el.src = "https://static.cloudflareinsights.com/beacon.min.js";
  el.setAttribute("data-cf-beacon", JSON.stringify({ token: cloudflare, spa: true }));
  document.head.appendChild(el);
};
