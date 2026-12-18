import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site-config";

export const metadata: Metadata = buildPageMetadata({
  title: "QR Code Ordering System for Restaurants | Figit Table",
  description:
    "Modernize dining with Figit Table, a secure QR code ordering system for restaurants and cafes. Cut wait times, sync kitchen orders, and book a free demo.",
  path: "/figit-table",
  keywords: [
    "QR code ordering system for restaurants",
    "contactless table ordering software",
    "menuless ordering system",
    "cafe QR code ordering",
    "Figit Table",
  ],
});

export default function FigitTableLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
