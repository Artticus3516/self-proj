"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { updateAnalyticsConsent } from "@/lib/tracking";

const CONSENT_KEY = "cookie-consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId: number | null = null;
    try {
      const existing = window.localStorage.getItem(CONSENT_KEY);
      if (!existing) {
        rafId = window.requestAnimationFrame(() => setVisible(true));
      }
    } catch {
      rafId = window.requestAnimationFrame(() => setVisible(true));
    }

    const handleShow = () => setVisible(true);
    window.addEventListener("show-cookie-banner", handleShow);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("show-cookie-banner", handleShow);
    };
  }, []);

  const handleAccept = () => {
    try {
      window.localStorage.setItem(CONSENT_KEY, "accepted");
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
    updateAnalyticsConsent(true);
    window.dispatchEvent(new CustomEvent("consent-granted"));
    setVisible(false);
  };

  const handleReject = () => {
    try {
      window.localStorage.setItem(CONSENT_KEY, "declined");
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
    updateAnalyticsConsent(false);
    window.dispatchEvent(new CustomEvent("consent-declined"));
    setVisible(false);
  };

  if (!visible) {
    return null;
  }

  return (
    <div
      id="cookie-consent-banner"
      className="fixed bottom-0 inset-x-0 z-[9000] sm:bottom-5 sm:left-auto sm:right-5 sm:max-w-md"
      role="dialog"
      aria-modal="true"
      aria-label="Cookie consent"
    >
      <div className="rounded-t-xl sm:rounded-2xl border-t sm:border border-border bg-popover/95 backdrop-blur-xl px-3 py-1.5 sm:px-5 sm:py-4 shadow-2xl text-popover-foreground flex items-center justify-between gap-2.5 sm:block">
        <div className="min-w-0 sm:mb-3">
          <p className="text-[11px] leading-tight text-muted-foreground sm:hidden">
            <strong className="text-foreground font-semibold">Cookies</strong>{" "}
            (Consent Mode v2) ·{" "}
            <Link
              href="/privacy"
              className="hover:text-foreground underline underline-offset-2"
            >
              Privacy
            </Link>{" "}
            ·{" "}
            <Link
              href="/cookies"
              className="hover:text-foreground underline underline-offset-2"
            >
              Policy
            </Link>
          </p>
          <p className="hidden sm:block text-xs leading-relaxed text-muted-foreground">
            <strong className="text-foreground font-semibold">
              Privacy &amp; Cookies:
            </strong>{" "}
            Analytics (<strong className="text-foreground">Consent Mode v2</strong>
            ) stay denied until you consent (GDPR, CCPA &amp; DPDP Act 2023).{" "}
            <Link
              href="/privacy"
              className="hover:text-foreground underline underline-offset-2 transition-colors"
            >
              Privacy
            </Link>{" "}
            ·{" "}
            <Link
              href="/cookies"
              className="hover:text-foreground underline underline-offset-2 transition-colors"
            >
              Cookies
            </Link>
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 sm:grid sm:grid-cols-2 sm:gap-2">
          <button
            type="button"
            onClick={handleReject}
            className="min-h-[44px] min-w-[44px] rounded-xl border border-border bg-secondary px-3 py-2 text-xs font-medium text-secondary-foreground transition-colors hover:bg-muted cursor-pointer whitespace-nowrap"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="min-h-[44px] min-w-[44px] rounded-xl bg-primary hover:bg-primary-hover px-3 py-2 text-xs font-semibold text-primary-foreground transition-colors shadow-sm cursor-pointer whitespace-nowrap"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
