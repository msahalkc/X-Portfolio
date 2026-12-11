import { fireEvent, render, screen } from "@testing-library/react";
import CookieNotice, { OPEN_EVENT } from "../components/CookieNotice";

describe("cookie notice", () => {
  beforeEach(() => {
    localStorage.clear();
    document.head.querySelectorAll("script[src*='googletagmanager']").forEach((s) => s.remove());
  });

  test("shows nothing without a GA ID", () => {
    render(<CookieNotice gaId="" />);
    expect(screen.queryByRole("region", { name: "Cookie consent" })).not.toBeInTheDocument();
  });

  test("asks first, and loads GA only after Allow", () => {
    render(<CookieNotice gaId="G-TEST123" />);
    expect(document.querySelector("script[src*='googletagmanager']")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Allow" }));
    expect(localStorage.getItem("analytics-consent")).toBe("granted");
    expect(document.querySelector("script[src*='googletagmanager']")).not.toBeNull();
    expect(screen.queryByRole("region", { name: "Cookie consent" })).not.toBeInTheDocument();
  });

  test("No thanks is remembered and GA stays off; the footer link reopens it", () => {
    const { unmount } = render(<CookieNotice gaId="G-TEST456" />);
    fireEvent.click(screen.getByRole("button", { name: "No thanks" }));
    expect(localStorage.getItem("analytics-consent")).toBe("denied");
    expect(window["ga-disable-G-TEST456"]).toBe(true);
    unmount();

    render(<CookieNotice gaId="G-TEST456" />);
    expect(screen.queryByRole("region", { name: "Cookie consent" })).not.toBeInTheDocument();
    fireEvent(window, new Event(OPEN_EVENT));
    expect(screen.getByRole("region", { name: "Cookie consent" })).toBeInTheDocument();
  });
});
