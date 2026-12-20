"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { hasAnalyticsConsent, updateAnalyticsConsent } from "@/lib/tracking";

export function GoogleAnalytics() {
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    const syncConsent = () => {
      setConsented(hasAnalyticsConsent());
    };

    const handleStorage = () => {
      const granted = hasAnalyticsConsent();
      setConsented(granted);
      updateAnalyticsConsent(granted);
    };

    const raf = window.requestAnimationFrame(syncConsent);
    window.addEventListener("consent-granted", syncConsent);
    window.addEventListener("consent-declined", syncConsent);
    window.addEventListener("storage", handleStorage);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("consent-granted", syncConsent);
      window.removeEventListener("consent-declined", syncConsent);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  if (!consented || !measurementId) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`}
        strategy="afterInteractive"
      />
      <Script id="figit-ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('config', '${measurementId}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
