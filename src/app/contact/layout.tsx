import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site-config";
import {
  buildBreadcrumbJsonLd,
  buildContactPageJsonLd,
  serializeJsonLd,
} from "@/lib/schema";

const DESCRIPTION =
  "Start your SaaS, IaaS, automation, or Figit Table QR ordering rollout with Figit. Submit your brief for a technical scope and architecture plan in 48 hours.";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Figit | Book a Free Figit Table Demo or Scope",
  description: DESCRIPTION,
  path: "/contact",
  keywords: [
    "contact Figit",
    "Figit Table demo",
    "QR code ordering system demo",
    "B2B SaaS engineering brief",
    "IaaS architecture consultation",
  ],
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);
  const contactPageJsonLd = buildContactPageJsonLd(DESCRIPTION);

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
          __html: serializeJsonLd(contactPageJsonLd),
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
