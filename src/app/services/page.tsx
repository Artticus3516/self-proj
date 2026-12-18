import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageTracker } from "@/components/PageTracker";
import { BRAND } from "@/lib/site-config";

const SERVICES = [
  {
    index: "01",
    label: "IaaS",
    title: "Infrastructure as a Service (IaaS)",
    summary:
      "Architect and provision resilient multi-region server topologies built for sustained load. We engineer Kubernetes clusters, Infrastructure-as-Code templates, and automated CI/CD deployment pipelines.",
    capabilities: [
      "Multi-Region High-Availability Clusters",
      "Terraform & Infrastructure-as-Code Modules",
      "Zero-Downtime CI/CD & Rollback Pipelines",
      "Auto-Scaling & Load Balancing Policies",
      "TLS 1.3 Hardening & Security Auditing",
    ],
    guideHref: "/blog/iaas-cloud-infrastructure-high-availability",
    guideLabel: "Read our IaaS high-availability guide",
  },
  {
    index: "02",
    label: "SaaS",
    title: "Multi-Tenant SaaS Engineering",
    summary:
      "End-to-end engineering of production B2B software platforms. From strict PostgreSQL tenant isolation and RBAC permissions to subscription metering and real-time event streams.",
    capabilities: [
      "Multi-Tenant Database Isolation & RLS",
      "Authentication, SSO & Role-Based Access",
      "Real-Time Order, Webhook & Event APIs",
      "Usage Metering & Subscription Billing",
      "Observability & Query Performance Tuning",
    ],
    guideHref: "/blog/multi-tenant-saas-engineering-architecture",
    guideLabel: "Explore multi-tenant SaaS architecture",
  },
  {
    index: "03",
    label: "Web & UI",
    title: "Custom Web Development & Interactive UI",
    summary:
      "High-converting web platforms built with Next.js App Router, React, accessible component systems, and WebGL accents tuned for sub-2.5s LCP, sub-200ms INP, and zero layout shift.",
    capabilities: [
      "Next.js App Router & SSR/SSG Architecture",
      "Accessible Design Systems (WCAG 2.2 AA)",
      "Interactive 3D & WebGL Brand Surfaces",
      "Core Web Vitals & Bundle Optimization",
      "Security Headers, CSP & Edge Caching",
    ],
    guideHref: "/figit-table",
    guideLabel: "See our live web UI in Figit Table",
  },
  {
    index: "04",
    label: "Automation",
    title: "Business Workflow Automation",
    summary:
      "Eliminate manual copy-paste operations and fragile spreadsheets. We connect CRM, billing, inventory, and kitchen or support queues through idempotent, observable automation pipelines.",
    capabilities: [
      "Idempotent Webhook & Queue Processing",
      "CRM, ERP & Billing Synchronization",
      "Automated Onboarding & Provisioning",
      "Dead-Letter Alerting & Audit Trails",
      "Custom Internal Operations Portals",
    ],
    guideHref: "/blog/business-workflow-automation-guide",
    guideLabel: "Read the workflow automation playbook",
  },
  {
    index: "05",
    label: "MVP",
    title: "B2B MVP Software Development",
    summary:
      "Launch a commercial-ready B2B MVP in 4 to 8 weeks without throwing away your codebase at Series A. We ship clean schemas, authentication, and core workflows ready for paying customers.",
    capabilities: [
      "48-Hour Technical Scope & Architecture",
      "4-to-8-Week Production Release Cadence",
      "Automated Playwright & Unit Verification",
      "Clean Extensible Domain Modeling",
      "Post-Launch Telemetry & Iteration",
    ],
    guideHref: "/blog/mvp-development-for-b2b-startups",
    guideLabel: "Explore B2B MVP development sprints",
  },
  {
    index: "06",
    label: "SEO & GEO",
    title: "Technical SEO, GEO & AEO Engineering",
    summary:
      "Engineer search visibility directly into your codebase. We implement semantic HTML hierarchies, valid schema.org JSON-LD, crawlable sitemaps, llms.txt readiness, and answer-engine content clusters.",
    capabilities: [
      "Technical Crawlability & Canonical Architecture",
      "Schema.org JSON-LD Validation & Graphs",
      "Generative Engine Optimization (GEO / llms.txt)",
      "Answer Engine Optimization (AEO) Content",
      "Consent-Gated GA4 & Conversion Attribution",
    ],
    guideHref: "/blog/technical-seo-geo-aeo-b2b-saas",
    guideLabel: "Read the B2B technical SEO & GEO guide",
  },
  {
    index: "07",
    label: "Hospitality QR",
    title: "Figit Table — QR Code Ordering System",
    summary:
      "Our flagship managed service for restaurants, cafes, and bistros. Guests scan a signed table QR code to order directly from their phone browser—routing verified tickets straight to kitchen and counter displays with zero app downloads.",
    capabilities: [
      "Table-Specific Signed QR Code Ordering",
      "Menuless Mobile Web Menu (Zero App Download)",
      "Direct Kitchen & Counter Order Display Routing",
      "Live 86 / Sold-Out & Modifier Management",
      "Free Live Demo & Custom Venue Onboarding",
    ],
    guideHref: "/figit-table",
    guideLabel: "Explore Figit Table & book a free demo",
  },
];

const DELIVERY_COMPARISON = [
  {
    engagement: "B2B MVP Sprint",
    timeline: "4–8 weeks",
    outcome: "Production app, auth, core workflow & deployment pipeline",
    bestFor: "Seed startups & new product lines",
  },
  {
    engagement: "Multi-Tenant SaaS Build",
    timeline: "8–16 weeks",
    outcome: "Tenant-isolated architecture, APIs, billing & observability",
    bestFor: "Scaling B2B SaaS platforms",
  },
  {
    engagement: "IaaS & Automation Modernization",
    timeline: "4–12 weeks",
    outcome: "High-availability cloud topology & automated ops pipelines",
    bestFor: "Teams replacing manual or legacy stacks",
  },
  {
    engagement: "Figit Table Rollout",
    timeline: "< 48 hours",
    outcome: "Signed table QR ordering & kitchen display workflow",
    bestFor: "Restaurants, cafes & hospitality groups",
  },
];

const FAQS = [
  {
    question: "How does Figit structure B2B SaaS engineering engagements?",
    answer:
      "Every engagement begins with a 48-hour technical scoping review covering data models, tenant isolation, latency targets, and deployment topology. We then deliver in weekly milestones with automated tests, infrastructure-as-code definitions, and direct repository access.",
  },
  {
    question: "What does Infrastructure as a Service (IaaS) engineering include?",
    answer:
      "Figit designs and provisions cloud server topologies, containerized Kubernetes or serverless workloads, CI/CD release pipelines, auto-scaling policies, and security hardening aligned with a 99.99% uptime target.",
  },
  {
    question: "Do you build custom web apps and interactive UI alongside backend systems?",
    answer:
      "Yes. Our Custom Web Development & Interactive UI practice builds accessible Next.js App Router applications, responsive design systems, and WebGL experiences engineered to meet Core Web Vitals thresholds (LCP under 2.5s, INP under 200ms, CLS under 0.1).",
  },
  {
    question: "How fast can a B2B MVP launch with Figit?",
    answer:
      "Focused B2B MVPs typically ship to production within 4 to 8 weeks. Because we use clean relational schemas, automated verification, and managed cloud primitives from day one, your MVP scales without a full rewrite.",
  },
  {
    question: "How does technical SEO, GEO, and AEO fit into software engineering?",
    answer:
      "Search and AI engines evaluate HTML structure, structured data, performance, and topical authority together. We engineer clean canonical tags, schema.org JSON-LD, llms.txt manifests, and scannable answer blocks directly into your Next.js application.",
  },
  {
    question: "Can we use Figit Table as a standalone service without custom engineering?",
    answer:
      "Yes. Figit Table is one of Figit's core services—a turnkey QR code ordering system for restaurants and cafes with a free live demo and no upfront demo cost. Our engineering team also supports custom POS integrations for multi-location hospitality groups.",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <PageTracker path="/services" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-28 sm:pt-32 pb-24 space-y-20">
        {/* ── Page Header ─────────────────────────────────────────────── */}
        <section className="max-w-3xl space-y-5">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
            ]}
          />
          <p className="font-mono text-xs tracking-[0.25em] text-muted-foreground uppercase">
            {BRAND.name} Service Catalogue · {BRAND.motto}
          </p>
          <h1 className="font-extrabold tracking-tight text-foreground">
            FIGIT — B2B SaaS, Cloud Infrastructure, Web, Automation &amp; SEO
            Services
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
            Founded in {BRAND.foundingYear}, Figit partners with remote-first B2B
            teams worldwide across seven core disciplines—combining
            high-availability cloud architecture, production SaaS development,
            custom interactive web UI, workflow automation, rapid MVP building,
            technical SEO/GEO/AEO, and our{" "}
            <Link
              href="/figit-table"
              className="text-foreground underline underline-offset-4 hover:text-primary"
            >
              Figit Table QR code ordering service
            </Link>{" "}
            for restaurants and cafes.
          </p>
        </section>

        {/* ── 7 Service Cards (Includes Figit Table) ──────────────────── */}
        <section aria-label="Core engineering services">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((service) => (
              <article
                key={service.index}
                className={`flex flex-col justify-between rounded-2xl border backdrop-blur-xl p-6 space-y-5 hover:border-primary/40 transition-colors ${
                  service.index === "07"
                    ? "border-primary/40 bg-card/90 md:col-span-2 lg:col-span-3"
                    : "border-border bg-card/85"
                }`}
              >
                <div className="space-y-4">
                  <div className="border-b border-border pb-4 space-y-1">
                    <span className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
                      [{service.index}] · {service.label}
                    </span>
                    <h2 className="text-lg font-semibold text-foreground tracking-tight">
                      {service.title}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {service.summary}
                  </p>

                  <div>
                    <h3 className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase mb-2.5">
                      Core Capabilities
                    </h3>
                    <ul className="space-y-1.5">
                      {service.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground"
                        >
                          <span
                            className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0"
                            aria-hidden="true"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2 border-t border-border">
                  <Link
                    href={service.guideHref}
                    className="inline-block py-1 text-xs font-medium text-primary hover:underline underline-offset-4"
                  >
                    {service.guideLabel} →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── Comparison Table (AEO / GEO Structured Data) ────────────── */}
        <section className="space-y-5">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-bold tracking-tight text-foreground">
              How Does Figit Deliver B2B Engineering Projects Without Agency Friction?
            </h2>
            <p className="rounded-xl border border-primary/25 bg-primary/5 p-4 text-sm sm:text-base font-medium text-foreground leading-relaxed">
              Figit eliminates multi-week discovery overhead by delivering a
              written technical scope and preliminary cloud architecture diagram
              within 48 hours of intake, followed by weekly production-tested
              milestones with full repository ownership and zero vendor lock-in.
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Instead of handing off vague slide decks, senior engineers remain
              directly accountable from initial schema design through CI/CD
              hardening, Core Web Vitals optimization, and production launch.
              Whether you need multi-tenant PostgreSQL isolation, resilient IaaS
              automation, or search-ready Next.js storefronts, every deliverable
              ships with clean TypeScript contracts, automated tests, and clear
              operational runbooks.
            </p>
          </div>
        </section>

        {/* ── Comparison Table (AEO / GEO Structured Data) ────────────── */}
        <section className="space-y-5">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-bold tracking-tight text-foreground">
              How Do Figit Engineering Tracks Compare by Timeline?
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Every engagement starts with a 48-hour technical brief. Teams
              select a focused MVP sprint, full SaaS build, cloud automation
              modernization, or turnkey Figit Table rollout based on launch
              urgency and integration depth.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border bg-card/85 backdrop-blur-xl">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="p-4 font-semibold text-foreground">
                    Engagement Track
                  </th>
                  <th className="p-4 font-semibold text-foreground">
                    Typical Timeline
                  </th>
                  <th className="p-4 font-semibold text-foreground">
                    Primary Deliverable
                  </th>
                  <th className="p-4 font-semibold text-foreground">
                    Best Fit
                  </th>
                </tr>
              </thead>
              <tbody>
                {DELIVERY_COMPARISON.map((row) => (
                  <tr
                    key={row.engagement}
                    className="border-b border-border last:border-b-0"
                  >
                    <td className="p-4 font-medium text-foreground">
                      {row.engagement}
                    </td>
                    <td className="p-4 font-mono text-xs text-foreground">
                      {row.timeline}
                    </td>
                    <td className="p-4 text-muted-foreground">{row.outcome}</td>
                    <td className="p-4 text-muted-foreground">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── CTA Block ────────────────────────────────────────────────── */}
        <section className="rounded-2xl border border-border bg-card/85 backdrop-blur-xl p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="font-mono text-xs tracking-[0.22em] text-muted-foreground uppercase">
              Ready to Deploy?
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
              Start with a scoped 48-hour architecture brief.
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Share your SaaS, IaaS, web, automation, or{" "}
              <Link
                href="/figit-table"
                className="text-foreground underline underline-offset-4 hover:text-primary"
              >
                Figit Table QR ordering
              </Link>{" "}
              requirements and receive a concrete technical plan within 48
              hours.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 inline-flex items-center justify-center min-h-[44px] px-7 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold tracking-wide transition-colors hover:bg-primary-hover shadow-md"
          >
            Request Technical Brief
          </Link>
        </section>

        {/* ── SSR FAQ Section ──────────────────────────────────────────── */}
        <section className="max-w-3xl space-y-8">
          <div className="space-y-2">
            <p className="font-mono text-xs tracking-[0.25em] text-muted-foreground uppercase">
              Common Questions
            </p>
            <h2 className="font-bold tracking-tight text-foreground">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion items={FAQS} />
        </section>
      </div>
    </main>
  );
}
