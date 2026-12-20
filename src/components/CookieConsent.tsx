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
      className="fixed bottom-4 left-4 right-4 z-[9000] md:bottom-6 md:left-auto md:right-6 md:max-w-md"
      role="dialog"
      aria-modal="true"
      aria-label="Cookie consent"
    >
      <div className="rounded-2xl border border-border bg-popover/95 backdrop-blur-xl px-5 py-4 shadow-2xl text-popover-foreground">
        <div className="flex items-start gap-3 mb-3">
          <span className="mt-0.5 text-lg" aria-hidden="true">
            🍪
          </span>
          <div>
            <p className="text-sm font-semibold text-foreground">
              Your Privacy Choices (Cookie Consent)
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              We use essential browser storage and Google Tag Manager with{" "}
              <strong className="text-foreground">Consent Mode v2</strong> to
              evaluate traffic and improve Figit. Aligned with{" "}
              <strong className="text-foreground">GDPR</strong>,{" "}
              <strong className="text-foreground">CCPA</strong>, and the{" "}
              <strong className="text-foreground">DPDP Act 2023</strong>,
              analytics cookies and storage remain denied until you grant
              explicit consent.
            </p>
          </div>
        </div>

        <div className="mb-4 flex gap-3 text-xs text-muted-foreground">
          <Link
            href="/privacy"
            className="hover:text-foreground underline underline-offset-2 transition-colors py-1"
          >
            Privacy Policy
          </Link>
          <span aria-hidden="true" className="py-1">
            ·
          </span>
          <Link
            href="/cookies"
            className="hover:text-foreground underline underline-offset-2 transition-colors py-1"
          >
            Cookie Policy
          </Link>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleReject}
            className="flex-1 min-h-[44px] rounded-xl border border-border bg-secondary px-4 py-2.5 text-xs font-medium text-secondary-foreground transition-colors hover:bg-muted cursor-pointer"
          >
            Reject All (Decline)
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="flex-1 min-h-[44px] rounded-xl bg-primary hover:bg-primary-hover px-4 py-2.5 text-xs font-semibold text-primary-foreground transition-colors shadow-sm cursor-pointer"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
