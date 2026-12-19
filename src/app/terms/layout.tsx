import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site-config";
import {
  buildBreadcrumbJsonLd,
  buildWebPageJsonLd,
  serializeJsonLd,
} from "@/lib/schema";

const DESCRIPTION =
  "Review Figit's Terms of Service for B2B software engineering, IaaS consulting, and Figit Table platform usage, including IP rights, SLAs, and liability terms.";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service & B2B Engineering Guidelines | Figit",
  description: DESCRIPTION,
  path: "/terms",
});

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Terms of Service", path: "/terms" },
  ]);
  const webPageJsonLd = buildWebPageJsonLd({
    name: "Terms of Service & B2B Engineering Guidelines | Figit",
    path: "/terms",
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
