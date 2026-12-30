import type { Metadata } from "next";
import Link from "next/link";
import { PageTracker } from "@/components/PageTracker";
import { BRAND, buildPageMetadata } from "@/lib/site-config";

export const metadata: Metadata = buildPageMetadata({
  title: "Figit | B2B SaaS, IaaS & QR Ordering Engineering Solutions",
  description:
    "Figit builds enterprise SaaS, IaaS cloud systems, web apps, workflow automation, and Figit Table QR ordering. Zero Friction. Infinite Scale. Scope your build.",
  path: "/",
  keywords: [
    "Figit",
    "QR code ordering system for restaurants",
    "Figit Table",
    "B2B SaaS engineering",
    "IaaS cloud architecture",
    "B2B IT services",
    "B2B solutions",
    "custom web development",
    "workflow automation",
    "MVP software development",
    "technical SEO and GEO",
  ],
});

const SERVICE_PILLARS = [
  {
    title: "Infrastructure as a Service (IaaS)",
    summary:
      "Multi-region cloud topologies, Kubernetes orchestration, CI/CD pipelines, and automated failover built for 99.99% target availability.",
    href: "/services/iaas-cloud-architecture",
    cta: "Explore IaaS cloud architecture",
  },
  {
    title: "Multi-Tenant SaaS Engineering",
    summary:
      "Production software platforms featuring tenant isolation, row-level PostgreSQL security, real-time APIs, and predictable billing telemetry.",
    href: "/services/saas-engineering",
    cta: "Explore multi-tenant SaaS engineering",
  },
  {
    title: "Custom Web Development & Interactive UI",
    summary:
      "Next.js App Router applications, accessible design systems, and GPU-offloaded WebGL surfaces engineered for fast LCP and zero layout shift.",
    href: "/services/custom-web-development",
    cta: "Explore custom web development",
  },
  {
    title: "Business Workflow Automation",
    summary:
      "Event-driven integrations connecting CRM, ERP, billing, and kitchen or operations queues to eliminate manual handoffs.",
    href: "/services/workflow-automation",
    cta: "Explore workflow automation services",
  },
  {
    title: "B2B MVP Software Development",
    summary:
      "Focused 4-to-8-week product launches built on clean schemas and automated tests so early traction scales without rewrites.",
    href: "/services/mvp-development",
    cta: "Explore B2B MVP development",
  },
  {
    title: "Technical SEO, GEO & AEO",
    summary:
      "Semantic HTML, schema.org JSON-LD, crawl optimization, and AI-answer readiness designed to capture high-intent B2B search demand.",
    href: "/services/technical-seo-geo-aeo",
    cta: "Explore technical SEO, GEO & AEO",
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen w-full text-foreground bg-transparent">
      <PageTracker path="/" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 pb-24 space-y-24">
        {/* ── Hero Section (Original Centered FIGIT Layout) ─────────────── */}
        <section className="min-h-screen flex flex-col items-center justify-start sm:justify-center text-center max-w-4xl mx-auto gap-5 sm:gap-6 pt-24 pb-12">
          <p className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 max-w-full px-3 sm:px-3.5 py-1.5 rounded-full border border-border bg-card/80 backdrop-blur-md text-[11px] sm:text-xs font-mono tracking-wider text-muted-foreground uppercase">
            <span className="whitespace-nowrap">Founded {BRAND.foundingYear}</span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap">{BRAND.motto}</span>
          </p>

          <h1 className="text-6xl sm:text-7xl md:text-8xl font-extrabold tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-foreground via-foreground-secondary to-muted-foreground drop-shadow-sm select-none">
            FIGIT
          </h1>

          <p className="hero-description text-foreground-secondary text-lg md:text-xl max-w-2xl leading-relaxed font-light tracking-wide">
            {BRAND.name} is a global remote-first B2B IT services company
            delivering scalable B2B solutions—from resilient IaaS cloud systems,
            multi-tenant SaaS platforms, custom web applications, workflow
            automation, MVPs, and technical SEO to{" "}
            <Link
              href="/figit-table"
              className="text-foreground underline underline-offset-4 hover:text-primary transition-colors font-normal"
            >
              Figit Table
            </Link>{" "}
            — our{" "}
            <strong className="text-foreground font-medium">
              QR code ordering system for restaurants
            </strong>{" "}
            and cafes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-2 w-full sm:w-auto">
            <Link
              href="/figit-table"
              className="inline-flex items-center justify-center min-h-[46px] px-8 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm transition-all duration-300 hover:bg-primary-hover hover:scale-105 active:scale-95 shadow-md text-center"
            >
              Explore Figit Table
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center min-h-[46px] px-8 py-3 rounded-full border border-border bg-card/60 backdrop-blur-sm text-foreground font-semibold text-sm transition-all duration-300 hover:bg-muted text-center"
            >
              Book a Free Demo
            </Link>
          </div>

          <div className="mt-10 pt-10 border-t border-border w-full flex flex-col items-center gap-6">
            <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-sm font-mono tracking-wider">
              <Link
                href="/services"
                className="text-muted-foreground hover:text-foreground transition-colors duration-300 flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
                IaaS
              </Link>
              <Link
                href="/services"
                className="text-muted-foreground hover:text-foreground transition-colors duration-300 flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
                SaaS
              </Link>
              <Link
                href="/figit-table"
                className="text-muted-foreground hover:text-foreground transition-colors duration-300 flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
                Figit Table
              </Link>
              <Link
                href="/services"
                className="text-muted-foreground hover:text-foreground transition-colors duration-300 flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
                Transform
              </Link>
            </div>
            <p className="text-xs font-mono tracking-[0.2em] text-muted-foreground uppercase">
              {BRAND.motto} · Global Remote-First B2B Engineering
            </p>
          </div>
        </section>

        {/* ── Flagship Product Spotlight: Figit Table ──────────────────── */}
        <section
          aria-labelledby="figit-table-heading"
          className="rounded-2xl border border-border bg-card/85 backdrop-blur-xl p-6 sm:p-10 space-y-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-border pb-6">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono text-xs tracking-[0.22em] text-primary uppercase">
                Flagship Hospitality Platform
              </p>
              <h2
                id="figit-table-heading"
                className="font-bold tracking-tight text-foreground"
              >
                Figit Table: Secure QR Code Ordering System for Restaurants
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Replace static PDFs and app downloads with a fast, menuless web
                menu tied to each dining table. When guests scan a table QR
                code, Figit Table authenticates the table session and streams
                confirmed orders straight to your kitchen or counter display —
                cutting wait times and raising table turnover.
              </p>
            </div>
            <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3">
              <div className="text-left lg:text-right">
                <p className="font-mono text-xs text-muted-foreground uppercase">
                  Live Product Walkthrough
                </p>
                <p className="text-2xl font-bold text-foreground font-mono">
                  Free Demo
                </p>
              </div>
              <Link
                href="/contact?product=figit-table"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary-hover transition-colors"
              >
                Book a Free Figit Table Demo
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-xl border border-border bg-background/60 p-5 space-y-2">
              <h3 className="text-base font-semibold text-foreground">
                Menuless Ordering for Cafes
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Let coffee shops and quick-service venues turn counter queues
                into self-paced table orders with instant modifier and dietary
                filtering.
              </p>
              <Link
                href="/figit-table/menuless-ordering-for-cafes"
                className="inline-block pt-1 text-xs font-medium text-primary hover:underline underline-offset-4"
              >
                See menuless cafe workflows →
              </Link>
            </div>

            <div className="rounded-xl border border-border bg-background/60 p-5 space-y-2">
              <h3 className="text-base font-semibold text-foreground">
                Kitchen Routing &amp; Ordering ROI
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Eliminate manual ticket re-entry, sync modifiers with POS and
                kitchen screens, and quantify table-turn savings across shifts.
              </p>
              <Link
                href="/figit-table/qr-ordering-roi-and-pos-workflow"
                className="inline-block pt-1 text-xs font-medium text-primary hover:underline underline-offset-4"
              >
                Analyze QR ordering ROI &amp; POS sync →
              </Link>
            </div>

            <div className="rounded-xl border border-border bg-background/60 p-5 space-y-2">
              <h3 className="text-base font-semibold text-foreground">
                Tamper-Resistant QR Security
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Cryptographically signed table tokens, strict TLS transport, and
                per-table rate limiting protect guests and venue operators from
                spoofed codes.
              </p>
              <Link
                href="/figit-table/secure-qr-table-ordering-architecture"
                className="inline-block pt-1 text-xs font-medium text-primary hover:underline underline-offset-4"
              >
                Inspect secure QR ordering architecture →
              </Link>
            </div>
          </div>
        </section>

        {/* ── End-to-End B2B Engineering Capabilities ──────────────────── */}
        <section aria-labelledby="b2b-services-heading" className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs tracking-[0.22em] text-muted-foreground uppercase">
                Full-Stack B2B Capabilities
              </p>
              <h2
                id="b2b-services-heading"
                className="font-bold tracking-tight text-foreground"
              >
                Six Engineering Disciplines Built for Zero Friction
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                From initial MVP validation to multi-region cloud orchestration,
                Figit partners with B2B teams worldwide to ship durable software
                with clear documentation and measurable SLAs.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-xl border border-border bg-card/80 text-sm font-medium text-foreground hover:bg-muted transition-colors shrink-0"
            >
              View All Services
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICE_PILLARS.map((item) => (
              <article
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card/80 backdrop-blur-xl p-6 space-y-4 hover:border-primary/40 transition-colors"
              >
                <div className="space-y-2">
                  <h3 className="text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.summary}
                  </p>
                </div>
                <Link
                  href={item.href}
                  className="text-xs font-medium text-primary hover:underline underline-offset-4 py-1"
                >
                  {item.cta} →
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* ── Engineering Standards & Editorial Guides ─────────────────── */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-border bg-card/80 backdrop-blur-xl p-6 sm:p-8 space-y-4">
            <p className="font-mono text-xs tracking-[0.22em] text-muted-foreground uppercase">
              Why Global Teams Choose Figit
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              {BRAND.motto}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Founded in {BRAND.foundingYear} as a remote-first engineering
              firm, Figit removes organizational drag between architecture and
              deployment. Every system we deliver includes infrastructure-as-code
              definitions, observability dashboards, and clear operational
              runbooks so your internal team retains full ownership.
            </p>
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="rounded-xl border border-border bg-background/60 p-3 text-center">
                <p className="text-lg font-bold font-mono text-foreground">
                  99.99%
                </p>
                <p className="text-xs text-muted-foreground">Target Uptime</p>
              </div>
              <div className="rounded-xl border border-border bg-background/60 p-3 text-center">
                <p className="text-lg font-bold font-mono text-foreground">
                  &lt; 48h
                </p>
                <p className="text-xs text-muted-foreground">Tech Scope SLA</p>
              </div>
              <div className="rounded-xl border border-border bg-background/60 p-3 text-center">
                <p className="text-lg font-bold font-mono text-foreground">
                  2026
                </p>
                <p className="text-xs text-muted-foreground">Founded</p>
              </div>
            </div>
            <div className="pt-2">
              <Link
                href="/about"
                className="text-sm font-medium text-primary hover:underline underline-offset-4"
              >
                Read about Figit&apos;s engineering philosophy →
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card/80 backdrop-blur-xl p-6 sm:p-8 space-y-4">
            <p className="font-mono text-xs tracking-[0.22em] text-muted-foreground uppercase">
              Latest Technical Research
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              Guides From the Figit Engineering Blog
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Practical architecture blueprints and product analyses written for
              CTOs, hospitality operators, and SaaS founders.
            </p>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/blog/qr-code-ordering-system-for-restaurants-guide"
                  className="text-foreground hover:text-primary underline underline-offset-4 transition-colors"
                >
                  How a QR Code Ordering System for Restaurants Works End-to-End
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/multi-tenant-saas-engineering-architecture"
                  className="text-foreground hover:text-primary underline underline-offset-4 transition-colors"
                >
                  Multi-Tenant SaaS Engineering Architecture &amp; Tenant Isolation
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/mvp-development-for-b2b-startups"
                  className="text-foreground hover:text-primary underline underline-offset-4 transition-colors"
                >
                  B2B MVP Development: Shipping Production Systems Without Debt
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/technical-seo-geo-aeo-b2b-saas"
                  className="text-foreground hover:text-primary underline underline-offset-4 transition-colors"
                >
                  Technical SEO, GEO &amp; AEO Playbook for B2B Software Teams
                </Link>
              </li>
            </ul>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/blog"
                className="text-sm font-medium text-primary hover:underline underline-offset-4"
              >
                Browse all engineering guides →
              </Link>
              <Link
                href="/contact"
                className="text-sm font-medium text-foreground hover:text-primary underline underline-offset-4"
              >
                Request a 48-hour technical brief →
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
