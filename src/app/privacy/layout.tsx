import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site-config";
import {
  buildBreadcrumbJsonLd,
  buildWebPageJsonLd,
  serializeJsonLd,
} from "@/lib/schema";

const DESCRIPTION =
  "Read Figit's Privacy Policy covering GDPR, CCPA, and DPDP Act compliance. Learn how we protect data, honor consent choices, and process service inquiries.";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy & Global Data Protection Rules | Figit",
  description: DESCRIPTION,
  path: "/privacy",
});

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy" },
  ]);
  const webPageJsonLd = buildWebPageJsonLd({
    name: "Privacy Policy & Global Data Protection Rules | Figit",
    path: "/privacy",
    description: DESCRIPTION,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(webPageJsonLd),
        }}
      /><script async src="https://www.googletagmanager.com/gtm.js?id=GTM-W74C8TN8"></script>
        <script>
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
        </script>
      {children}
    </>
  );
}
