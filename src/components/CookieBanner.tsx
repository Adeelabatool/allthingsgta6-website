import { useEffect, useState } from "react";
import {
  GTM_ID,
  readChoice,
  saveChoice,
  startAnalytics,
  stopAnalytics,
  type CookieChoice,
} from "@/lib/analytics";

const OPEN_EVENT = "atg6-cookie-settings";

/** Footer button that lets a visitor change their mind. */
export function CookieSettingsButton() {
  if (!GTM_ID) return null;
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className="mt-1 block text-accent hover:underline"
    >
      Cookie settings
    </button>
  );
}

/** Asks once, treats both answers equally, and never blocks the page. */
export function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!GTM_ID) return;
    const choice = readChoice();
    if (choice === "accepted") startAnalytics();
    if (choice === null) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  if (!GTM_ID || !open) return null;

  const choose = (choice: CookieChoice) => {
    saveChoice(choice);
    if (choice === "accepted") startAnalytics();
    else stopAnalytics();
    setOpen(false);
  };

  const button =
    "min-h-11 flex-1 rounded-lg border border-accent/60 bg-accent/10 px-5 py-2 text-sm font-bold text-foreground hover:bg-accent/25 sm:flex-none";

  return (
    <section
      aria-label="Cookie choice"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-3xl rounded-xl border border-border bg-background p-4 shadow-2xl sm:flex sm:items-center sm:gap-6"
    >
      <p className="text-sm leading-relaxed text-foreground/90">
        <strong className="text-foreground">Can we count your visit?</strong> We'd like to use
        Google Analytics cookies to see which guides help. We don't use them for ads.{" "}
        <a href="/privacy" className="text-accent underline underline-offset-2">
          Privacy policy
        </a>
      </p>
      <div className="mt-3 flex shrink-0 gap-3 sm:mt-0">
        <button type="button" className={button} onClick={() => choose("declined")}>
          Decline
        </button>
        <button type="button" className={button} onClick={() => choose("accepted")}>
          Accept
        </button>
      </div>
    </section>
  );
}
