"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { hasAnalyticsConsent } from "@/lib/tracking";

const DEFAULT_GTM_ID = "GTM-W74C8TN8";

export function GoogleAnalytics() {
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID?.trim() || DEFAULT_GTM_ID;
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    const syncConsent = () => {
      setConsented(hasAnalyticsConsent());
    };

    const raf = window.requestAnimationFrame(syncConsent);
    window.addEventListener("consent-granted", syncConsent);
    window.addEventListener("storage", syncConsent);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("consent-granted", syncConsent);
      window.removeEventListener("storage", syncConsent);
    };
  }, []);

  if (!consented || (!measurementId && !gtmId)) {
    return null;
  }

  return (
    <>
      {gtmId && (
        <Script id="figit-gtm-init" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+encodeURIComponent(i)+dl;
            f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${gtmId}');
          `}
        </Script>
      )}
      {measurementId && (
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
              gtag('js', new Date());
              gtag('config', '${measurementId}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}
    </>
  );
}
