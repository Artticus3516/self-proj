import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site-config";

export const metadata: Metadata = buildPageMetadata({
  title: "Engineering Blog: SaaS, Cloud, SEO & QR Tech | Figit",
  description:
    "Explore Figit engineering guides on QR code ordering systems, multi-tenant SaaS, MVP launches, IaaS reliability, workflow automation, and technical GEO/SEO.",
  path: "/blog",
  keywords: [
    "Figit engineering blog",
    "QR code ordering system guides",
    "multi-tenant SaaS architecture",
    "B2B MVP development",
    "IaaS cloud infrastructure",
    "technical SEO and GEO",
  ],
});

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
