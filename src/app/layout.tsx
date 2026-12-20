import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { PreLoader } from "@/components/PreLoader";
import { CookieConsent } from "@/components/CookieConsent";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import BackgroundWaveWrapper from "@/components/BackgroundWaveWrapper";
import { cn } from "@/lib/utils";
import { BRAND, SITE_URL, buildPageMetadata } from "@/lib/site-config";
import {
  buildOrganizationJsonLd,
  buildWebsiteJsonLd,
  serializeJsonLd,
} from "@/lib/schema";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim();
const bingVerification = process.env.NEXT_PUBLIC_BING_VERIFICATION?.trim();
const gtmId = process.env.NEXT_PUBLIC_GTM_ID?.trim() || "GTM-W74C8TN8";

const baseMetadata = buildPageMetadata({
  title: "Figit | B2B SaaS, IaaS & QR Ordering Engineering Solutions",
  description:
    "Figit builds enterprise SaaS, IaaS cloud systems, web apps, workflow automation, and Figit Table QR ordering. Zero Friction. Infinite Scale. Scope your build.",
  path: "/",
  keywords: [
    "Figit",
    "B2B SaaS engineering",
    "QR code ordering system for restaurants",
    "Figit Table",
    "IaaS cloud architecture",
    "custom web development",
    "workflow automation",
    "MVP development",
    "technical SEO",
  ],
});

export const metadata: Metadata = {
  ...baseMetadata,
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [{ url: BRAND.faviconPath, type: "image/jpeg" }],
    shortcut: [BRAND.faviconPath],
    apple: [{ url: BRAND.faviconPath, type: "image/jpeg" }],
  },
  ...(gscVerification || bingVerification
    ? {
        verification: {
          ...(gscVerification ? { google: gscVerification } : {}),
          ...(bingVerification
            ? { other: { "msvalidate.01": bingVerification } }
            : {}),
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = buildOrganizationJsonLd();
  const websiteJsonLd = buildWebsiteJsonLd();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "h-full",
        "antialiased",
        geistMono.variable,
        "font-sans",
        inter.variable
      )}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('consent', 'default', {
                analytics_storage: 'denied',
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied',
                wait_for_update: 500
              });
              try {
                if (window.localStorage.getItem('cookie-consent') === 'accepted') {
                  gtag('consent', 'update', {
                    analytics_storage: 'granted',
                    ad_storage: 'denied',
                    ad_user_data: 'denied',
                    ad_personalization: 'denied'
                  });
                }
              } catch (e) {}
              gtag('js', new Date());
            `,
          }}
        />
        <script
          async
          src={`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(organizationJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(websiteJsonLd),
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col relative bg-background text-foreground transition-colors duration-300"
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <PreLoader />
          <BackgroundWaveWrapper />
          <Suspense
            fallback={
              <header
                className="fixed inset-x-0 top-0 z-50 h-16"
                aria-hidden="true"
              />
            }
          >
            <Navbar />
          </Suspense>
          <div className="flex-1">{children}</div>
          <Footer />
          <CookieConsent />
          <GoogleAnalytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
