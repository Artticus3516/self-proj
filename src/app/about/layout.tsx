import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site-config";
import {
  buildBreadcrumbJsonLd,
  buildWebPageJsonLd,
  serializeJsonLd,
} from "@/lib/schema";

const DESCRIPTION =
  "Founded in 2026, Figit is a global remote-first B2B tech company built on Zero Friction. Infinite Scale. Meet our engineers and review our delivery standards.";

export const metadata: Metadata = buildPageMetadata({
  title: "About Figit | Global B2B Software & Cloud Engineering",
  description: DESCRIPTION,
  path: "/about",
  keywords: [
    "about Figit",
    "global remote B2B tech company",
    "Zero Friction Infinite Scale",
    "SaaS engineering team",
    "cloud architecture specialists",
    "Figit Table creators",
  ],
});

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);
  const webPageJsonLd = buildWebPageJsonLd({
    name: "About Figit | Global B2B Software & Cloud Engineering",
    path: "/about",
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
