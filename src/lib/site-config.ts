import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.figit.co.in"
)
  .replace(/\s+/g, "")
  .replace(/\/+$/, "");

export const BRAND = {
  name: "Figit",
  siteName: "Figit",
  legalName: "Figit",
  motto: "Zero Friction. Infinite Scale.",
  foundingYear: 2026,
  foundingDate: "2026-01-01",
  founder: "Arvind Khatter",
  gstNumber: "07RQPKK4464J1ZV",
  areaServed: "Worldwide",
  operatingModel: "Global Remote-First B2B Technology & SaaS Engineering",
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@figit.co.in",
  privacyEmail:
    process.env.NEXT_PUBLIC_PRIVACY_EMAIL || "privacy@figit.co.in",
  faviconPath: "/favicon.jpg",
  ogImagePath: "/opengraph-image",
  twitterImagePath: "/twitter-image",
  socialLinks: [
    process.env.NEXT_PUBLIC_X_URL,
    process.env.NEXT_PUBLIC_GITHUB_URL,
    process.env.NEXT_PUBLIC_LINKEDIN_URL,
  ].filter((u): u is string => Boolean(u && /^https?:\/\//.test(u.trim()))),
} as const;

export interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const normalizedPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const ogImageUrl = `${SITE_URL}${BRAND.ogImagePath}`;
  const twitterImageUrl = `${SITE_URL}${BRAND.twitterImagePath}`;

  return {
    title: { absolute: title },
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            noimageindex: false,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      type,
      title,
      description,
      url: canonicalUrl,
      siteName: BRAND.siteName,
      locale: "en_US",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      ...(type === "article" && publishedTime
        ? {
            publishedTime,
            ...(modifiedTime ? { modifiedTime } : {}),
            ...(authors && authors.length > 0 ? { authors } : {}),
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [twitterImageUrl],
    },
  };
}
