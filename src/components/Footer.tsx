"use client";

import Link from "next/link";
import { BRAND } from "@/lib/site-config";

const FOOTER_COLUMNS = [
  {
    heading: "Platform",
    links: [
      { label: "Home", href: "/" },
      { label: "Figit Table", href: "/figit-table" },
      { label: "Services", href: "/services" },
      { label: "Engineering Blog", href: "/blog" },
      { label: "About Figit", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Figit Table & Guides",
    links: [
      {
        label: "Menuless Ordering for Cafes",
        href: "/figit-table/menuless-ordering-for-cafes",
      },
      {
        label: "QR Ordering ROI & POS Workflow",
        href: "/figit-table/qr-ordering-roi-and-pos-workflow",
      },
      {
        label: "Secure QR Table Architecture",
        href: "/figit-table/secure-qr-table-ordering-architecture",
      },
      {
        label: "QR Software Comparison",
        href: "/figit-table/restaurant-qr-ordering-software-comparison",
      },
      {
        label: "Restaurant QR Ordering Guide",
        href: "/blog/qr-code-ordering-system-for-restaurants-guide",
      },
    ],
  },
  {
    heading: "Engineering & SEO",
    links: [
      {
        label: "Multi-Tenant SaaS Architecture",
        href: "/blog/multi-tenant-saas-engineering-architecture",
      },
      {
        label: "MVP Development for Startups",
        href: "/blog/mvp-development-for-b2b-startups",
      },
      {
        label: "High-Availability IaaS Cloud",
        href: "/blog/iaas-cloud-infrastructure-high-availability",
      },
      {
        label: "Workflow Automation Guide",
        href: "/blog/business-workflow-automation-guide",
      },
      {
        label: "Technical SEO, GEO & AEO",
        href: "/blog/technical-seo-geo-aeo-b2b-saas",
      },
    ],
  },
  {
    heading: "Legal & Privacy",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Cookie Policy", href: "/cookies" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Settings", href: "#cookie-settings" },
    ],
  },
];

export function Footer() {
  return (
    <footer
      className="border-t border-border bg-background-secondary text-foreground"
      role="contentinfo"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand block */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 group min-h-[44px]"
              aria-label="Figit Home"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 40 40"
                fill="none"
                aria-hidden="true"
                className="text-foreground"
              >
                <path
                  d="M20 2L38 20L20 38L2 20L20 2Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M20 10L30 20L20 30L10 20L20 10Z"
                  fill="currentColor"
                  fillOpacity="0.15"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-sm font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
                {BRAND.name}
              </span>
            </Link>
            <p className="text-xs font-semibold text-foreground tracking-wide">
              {BRAND.motto}
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground max-w-[240px]">
              Global remote-first B2B technology company engineering IaaS, SaaS,
              web systems, workflow automation, and Figit Table QR ordering.
            </p>
            <div className="flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full bg-emerald-500"
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-muted-foreground tracking-wider uppercase">
                Systems Online · Global
              </span>
            </div>
            {BRAND.socialLinks.length > 0 && (
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {BRAND.socialLinks.map((url) => (
                  <a
                    key={url}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[44px] py-2 text-xs text-muted-foreground hover:text-foreground underline underline-offset-4 transition-colors"
                  >
                    {url.includes("github")
                      ? "GitHub"
                      : url.includes("linkedin")
                      ? "LinkedIn"
                      : "X / Twitter"}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Link columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="space-y-2">
              <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase pb-1">
                {col.heading}
              </p>
              <ul className="space-y-0.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.href === "#cookie-settings" ? (
                      <button
                        type="button"
                        data-testid="privacy-settings-btn"
                        onClick={(e) => {
                          e.preventDefault();
                          try {
                            window.localStorage.removeItem("cookie-consent");
                          } catch {
                            // Ignore storage errors
                          }
                          window.dispatchEvent(
                            new CustomEvent("show-cookie-banner")
                          );
                        }}
                        className="min-h-[44px] inline-flex items-center py-2 text-xs text-muted-foreground hover:text-foreground transition-colors text-left cursor-pointer"
                      >
                        {l.label}
                      </button>
                    ) : (
                      <Link
                        href={l.href}
                        className="min-h-[44px] inline-flex items-center py-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="h-px bg-border mb-6" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 font-mono text-xs text-muted-foreground tracking-wide">
            <p>© {BRAND.foundingYear} {BRAND.name}. All rights reserved.</p>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <p>GSTIN: {BRAND.gstNumber}</p>
          </div>
          <p className="font-mono text-xs text-muted-foreground tracking-wide">
            {BRAND.motto}
          </p>
        </div>
      </div>
    </footer>
  );
}
