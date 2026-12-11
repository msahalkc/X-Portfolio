import { useEffect, useState } from "react";
import { readConsent, setConsent } from "../lib/analytics";
import { Pushpin } from "./DeskObjects";

export const OPEN_EVENT = "cookie-notice:open";

// Asks before Google Analytics sets cookies. Shown once (until answered), and again from the
// footer's "Cookie settings" link. Renders nothing when no GA ID is configured.
const CookieNotice = ({ gaId }) => {
  const [open, setOpen] = useState(() => Boolean(gaId) && !readConsent());

  useEffect(() => {
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  if (!gaId || !open) return null;

  const choose = (value) => {
    setConsent(value, gaId);
    setOpen(false);
  };

  return (
    <section className="cookie-notice sticky" role="region" aria-label="Cookie consent">
      <Pushpin />
      <p className="note cookie-title">Mind if I count your visit?</p>
      <p>
        Google Analytics would set a few cookies so I can see which pages people read. Cloudflare&apos;s cookie-free
        counter runs either way.
      </p>
      <div className="actions">
        <button className="btn btn-dark" type="button" onClick={() => choose("granted")}>
          Allow
        </button>
        <button className="btn btn-line" type="button" onClick={() => choose("denied")}>
          No thanks
        </button>
      </div>
    </section>
  );
};

export default CookieNotice;
