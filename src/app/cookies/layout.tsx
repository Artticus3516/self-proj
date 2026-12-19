import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site-config";
import {
  buildBreadcrumbJsonLd,
  buildWebPageJsonLd,
  serializeJsonLd,
} from "@/lib/schema";

const DESCRIPTION =
  "Understand how Figit uses essential storage and consent-gated analytics cookies. Review accept or decline behavior and manage your preferences anytime.";

export const metadata: Metadata = buildPageMetadata({
  title: "Cookie Policy & Consent Preference Controls | Figit",
  description: DESCRIPTION,
  path: "/cookies",
});

export default function CookiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Cookie Policy", path: "/cookies" },
  ]);
  const webPageJsonLd = buildWebPageJsonLd({
    name: "Cookie Policy & Consent Preference Controls | Figit",
    path: "/cookies",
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
