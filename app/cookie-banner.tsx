"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  CONSENT_CHANGE_EVENT,
  CONSENT_KEY,
  CONSENT_OPEN_EVENT,
  setConsent,
} from "./gtag";

type Stored = "granted" | "denied" | "unset" | "pending";

function subscribe(onChange: () => void) {
  window.addEventListener(CONSENT_CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function readStored(): Stored {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : "unset";
  } catch {
    /* storage blocked: ask every visit */
    return "unset";
  }
}

/* On the server and during hydration the choice is unknown, so render nothing. */
const readServer = (): Stored => "pending";

/**
 * Cookie consent banner. Accept and Reject carry equal weight (ICO guidance):
 * same button, same size, side by side. Google Analytics cookies are only set
 * after "Accept". The choice is stored in localStorage and the banner can be
 * reopened from the footer via the "cookie-consent-open" event.
 */
export default function CookieBanner() {
  const stored = useSyncExternalStore(subscribe, readStored, readServer);
  /* Set by a click: reopened from the footer, or closed after choosing (which
     also covers browsers where localStorage is blocked). */
  const [override, setOverride] = useState<"open" | "closed" | null>(null);

  useEffect(() => {
    const reopen = () => setOverride("open");
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, []);

  const open = override ? override === "open" : stored === "unset";
  if (!open) return null;

  const choose = (choice: "granted" | "denied") => {
    setConsent(choice);
    setOverride("closed");
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie preferences"
      /* Sits above the mobile call bar (z-40, bottom of the screen below lg). */
      className="fixed inset-x-3 bottom-[5.25rem] z-[90] mx-auto max-w-md rounded-lg border border-hairline bg-surface p-5 font-body text-ink shadow-deep lg:inset-x-auto lg:bottom-6 lg:right-6"
    >
      <p className="text-sm leading-relaxed text-muted">
        We use cookies to see which pages help people find us. They are only
        set if you accept. See our{" "}
        <Link
          href="/privacy"
          className="font-medium text-brass-strong underline underline-offset-4 hover:text-ink"
        >
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-4 flex gap-2.5">
        <button
          type="button"
          onClick={() => choose("denied")}
          className="btn btn-sm btn-primary flex-1"
        >
          Reject
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="btn btn-sm btn-primary flex-1"
        >
          Accept
        </button>
      </div>
    </div>
  );
}

/** Small footer link that reopens the banner so visitors can change their mind. */
export function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}
      className={className}
    >
      Cookie settings
    </button>
  );
}
