import { analytics, site } from "../data/content";
import { OPEN_EVENT } from "./CookieNotice";

const Footer = () => (
  <footer>
    <div className="wrap">
      <span>
        © {new Date().getFullYear()} {site.name}
        {analytics.ga4 && (
          <>
            {" · "}
            <button className="link-btn" type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
              Cookie settings
            </button>
          </>
        )}
      </span>
      <span className="note sig" aria-hidden="true">
        Sahal
      </span>
    </div>
  </footer>
);

export default Footer;
