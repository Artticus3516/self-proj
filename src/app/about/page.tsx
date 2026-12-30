import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageTracker } from "@/components/PageTracker";
import { BRAND } from "@/lib/site-config";

const PRINCIPLES = [
  {
    index: "01",
    title: "Systems Before Surface",
    body: "Every engagement starts at the data and infrastructure boundary. We model failure domains, latency budgets, and tenant isolation before writing application routes so reliability is structural rather than patched on.",
  },
  {
    index: "02",
    title: "Zero Friction Delivery",
    body: "True to our motto—Zero Friction. Infinite Scale.—we replace opaque agency handoffs with direct engineer-to-founder communication, automated CI/CD checks, and scoped 48-hour architecture briefs.",
  },
  {
    index: "03",
    title: "Transparent Ownership",
    body: "Every schema, cloud template, and operational runbook is documented in plain English and committed directly to your repositories. Your internal engineering team owns and understands everything we ship.",
  },
  {
    index: "04",
    title: "Scale by Design",
    body: "From Figit Table QR ordering during a busy Friday dinner rush to multi-region B2B SaaS workloads, capacity planning, rate limiting, and horizontal scaling are designed from day one.",
  },
];

const VALUES = [
  {
    label: "Reliability",
    description:
      "Multi-AZ architectures and automated health checks engineered toward 99.99% target availability.",
  },
  {
    label: "Global Remote-First",
    description:
      "Async-first collaboration across time zones serving B2B operators and hospitality teams worldwide.",
  },
  {
    label: "Clarity",
    description:
      "Direct technical documentation with zero vendor lock-in or inflated consulting jargon.",
  },
  {
    label: "Velocity",
    description:
      "Disciplined 4-to-8-week MVP cadences backed by strict TypeScript, automated testing, and observability.",
  },
  {
    label: "Security",
    description:
      "TLS 1.3 transport, signed table sessions, least-privilege IAM, and privacy-by-default analytics.",
  },
  {
    label: "Product Craft",
    description:
      "We build and operate Figit Table ourselves, applying real production lessons to every client engagement.",
  },
];

const ABOUT_FAQS = [
  {
    question: "Who is Figit and when was the company founded?",
    answer:
      "Figit is a global remote-first B2B technology and software engineering company founded in 2026 by Arvind Khatter. Guided by our motto, Zero Friction. Infinite Scale., we deliver IaaS cloud infrastructure, multi-tenant SaaS engineering, custom web apps, workflow automation, MVP builds, technical SEO, and our flagship Figit Table QR ordering platform.",
  },
  {
    question: "Where does Figit operate?",
    answer:
      "Figit operates globally with a distributed remote-first engineering model. We work directly with B2B startups, mid-market software teams, and restaurant or cafe operators worldwide without geographic restrictions.",
  },
  {
    question: "What is Figit Table?",
    answer:
      "Figit Table is Figit's flagship QR code ordering system for restaurants and cafes. Guests scan a signed table QR code in their browser with no app download required, and confirmed orders stream directly to kitchen and counter workflows.",
  },
  {
    question: "How quickly can Figit scope a new B2B project?",
    answer:
      "Once you submit your requirements through our contact page, our engineers review your workload constraints and return a written technical scope and preliminary architecture plan within 48 hours.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <PageTracker path="/about" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-28 sm:pt-32 pb-24 space-y-20">
        {/* ── Hero ────────────────────────────────────────────────────── */}
        <section className="max-w-3xl">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
            ]}
          />
          <p className="font-mono text-xs tracking-[0.25em] text-muted-foreground uppercase mb-4">
            About {BRAND.name} · {BRAND.motto}
          </p>
          <h1 className="font-extrabold tracking-tight text-foreground">
            FIGIT — Global B2B Engineering Built for Zero Friction and Infinite
            Scale.
          </h1>
          <div className="rounded-2xl border border-border bg-card/80 backdrop-blur-xl p-5 sm:p-6 mt-6 space-y-3">
            <p className="text-base sm:text-lg leading-relaxed text-foreground-secondary">
              Founded in {BRAND.foundingYear} by {BRAND.founder}, {BRAND.name} is
              a global remote-first B2B technology company architecting cloud
              infrastructure, multi-tenant SaaS platforms, custom web software,
              and automated operational workflows.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              Alongside client engineering, we build and operate{" "}
              <Link
                href="/figit-table"
                className="text-foreground underline underline-offset-4 hover:text-primary"
              >
                Figit Table
              </Link>
              , our secure QR code ordering system for restaurants and cafes.
              Building our own commercial SaaS product keeps our engineering
              team grounded in real-world latency, security, and uptime
              requirements.
            </p>
          </div>
        </section>

        {/* ── Stats strip ─────────────────────────────────────────────── */}
        <section
          aria-label="Company benchmarks"
          className="grid grid-cols-2 sm:grid-cols-4 gap-px border border-border rounded-2xl overflow-hidden bg-border"
        >
          {[
            { val: String(BRAND.foundingYear), label: "Founded" },
            { val: "Worldwide", label: "Remote-First Delivery" },
            { val: "99.99%", label: "Target Uptime SLA" },
            { val: "< 48h", label: "Technical Scope SLA" },
          ].map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center justify-center gap-1 bg-card/90 backdrop-blur-xl px-4 py-8"
            >
              <span className="text-xl sm:text-2xl font-bold text-foreground font-mono tracking-tight">
                {s.val}
              </span>
              <span className="text-xs font-mono tracking-wider text-muted-foreground uppercase text-center">
                {s.label}
              </span>
            </div>
          ))}
        </section>

        {/* ── Engineering Philosophy ───────────────────────────────────── */}
        <section className="space-y-8">
          <div className="space-y-2">
            <p className="font-mono text-xs tracking-[0.25em] text-muted-foreground uppercase">
              Engineering Philosophy
            </p>
            <h2 className="font-bold tracking-tight text-foreground">
              Principles Behind Every Build
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {PRINCIPLES.map((p) => (
              <div
                key={p.index}
                className="rounded-2xl border border-border bg-card/80 backdrop-blur-xl p-6 space-y-3 hover:border-primary/40 transition-colors"
              >
                <span className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
                  [{p.index}]
                </span>
                <h3 className="text-base font-semibold text-foreground">
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Core Values ──────────────────────────────────────────────── */}
        <section className="space-y-8">
          <div className="space-y-2">
            <p className="font-mono text-xs tracking-[0.25em] text-muted-foreground uppercase">
              Delivery Standards
            </p>
            <h2 className="font-bold tracking-tight text-foreground">
              How Our Remote-First Teams Operate
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {VALUES.map((v) => (
              <div
                key={v.label}
                className="rounded-2xl border border-border bg-card/70 backdrop-blur-xl p-5 space-y-2 hover:border-primary/40 transition-colors"
              >
                <h3 className="text-sm font-semibold text-foreground">
                  {v.label}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Methodology & Claim Basis ────────────────────────────────── */}
        <section className="space-y-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs tracking-[0.25em] text-muted-foreground uppercase">
              Transparency &amp; Proof
            </p>
            <h2 className="font-bold tracking-tight text-foreground">
              Methodology Behind Our Key Benchmarks
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              We label architectural targets, scoping commitments, and operational
              estimates transparently so B2B teams can evaluate Figit on verifiable
              engineering foundations.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-border bg-card/75 backdrop-blur-xl p-5 space-y-2">
              <h3 className="text-sm font-semibold text-foreground">
                99.99% Target Availability
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
                An architectural design target (not a blanket SLA guarantee)
                pursued via multi-AZ failover, automated health checks, and
                rollback-safe CI/CD pipelines.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card/75 backdrop-blur-xl p-5 space-y-2">
              <h3 className="text-sm font-semibold text-foreground">
                &lt; 48h Technical Scope
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
                Applies to standard B2B intake briefs submitted via{" "}
                <Link
                  href="/contact"
                  className="text-foreground underline underline-offset-4 hover:text-primary"
                >
                  /contact
                </Link>
                , delivering written architecture notes, failure domains, and
                milestone estimates.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card/75 backdrop-blur-xl p-5 space-y-2">
              <h3 className="text-sm font-semibold text-foreground">
                Figit Table Comparison &amp; ROI
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
                Evaluated on verifiable architectural capabilities—see our{" "}
                <Link
                  href="/figit-table/restaurant-qr-ordering-software-comparison"
                  className="text-foreground underline underline-offset-4 hover:text-primary"
                >
                  QR ordering software comparison
                </Link>{" "}
                and{" "}
                <Link
                  href="/figit-table/qr-ordering-roi-and-pos-workflow"
                  className="text-foreground underline underline-offset-4 hover:text-primary"
                >
                  ROI workflow breakdown
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────────────────── */}
        <section className="rounded-2xl border border-border bg-card/85 backdrop-blur-xl p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="font-mono text-xs tracking-[0.22em] text-muted-foreground uppercase">
              Partner With Figit
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
              Ready to build without operational friction?
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Review our{" "}
              <Link
                href="/services"
                className="text-foreground underline underline-offset-4 hover:text-primary"
              >
                B2B engineering services
              </Link>{" "}
              or submit your architecture brief to receive a written technical
              plan within 48 hours.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 inline-flex items-center justify-center min-h-[44px] px-7 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold tracking-wide transition-colors hover:bg-primary-hover shadow-md"
          >
            Start a Project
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
          <FaqAccordion items={ABOUT_FAQS} />
        </section>
      </div>
    </main>
  );
}
