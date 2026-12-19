import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageTracker } from "@/components/PageTracker";
import { TrackableCtaLink } from "@/components/TrackableCtaLink";
import { FIGIT_TABLE_CLUSTERS } from "@/lib/content/figit-table-clusters";
import {
  buildBreadcrumbJsonLd,
  buildFigitTableProductJsonLd,
  serializeJsonLd,
} from "@/lib/schema";
import { BRAND } from "@/lib/site-config";

const COMPARISON_ROWS = [
  [
    "Guest Onboarding",
    "Wait for host/server menu drop",
    "Download 80 MB native app + login",
    "Instant mobile browser scan (zero app)",
  ],
  [
    "Order Routing Speed",
    "Queued at shared POS terminals",
    "Routed via cloud app",
    "Real-time WebSocket stream to kitchen",
  ],
  [
    "Table Spoofing Defense",
    "N/A",
    "Account-gated",
    "HMAC-SHA256 signed table tokens",
  ],
  [
    "86 / Sold-Out Menu Control",
    "Verbal apologies or stickers",
    "CMS update",
    "Instant live toggle across all tables",
  ],
  [
    "Demo & Onboarding Cost",
    "Reprint fees + lost table turns",
    "High custom app + commission fees",
    "Free live demo (no cost to book)",
  ],
];

const FAQS = [
  {
    question: "How does Figit Table work as a QR code ordering system for restaurants?",
    answer:
      "Each dining table receives a cryptographically signed QR plaque. When guests scan the code with their phone camera, Figit Table opens an instant browser menu bound to that table and streams confirmed food and drink orders directly to your kitchen and counter display.",
  },
  {
    question: "Do diners need to download an app or create an account?",
    answer:
      "No. Figit Table works natively in iOS Safari and Android Chrome with zero app downloads, zero passwords, and zero PDF zooming.",
  },
  {
    question: "How much does it cost to book a Figit Table demo?",
    answer:
      "Booking a Figit Table demo is completely free with no upfront cost or obligation. We tailor a live walkthrough to your menu, table count, and kitchen workflow, and share custom venue pricing after scoping.",
  },
  {
    question: "How does Figit Table prevent fake or remote prank orders?",
    answer:
      "Every table plaque embeds an HMAC-signed, versioned token that cannot be guessed by incrementing a URL number, backed by server-side price validation, per-table rate limiting, and one-click token rotation.",
  },
  {
    question: "Is Figit Table suitable for cafes and quick-service bistros?",
    answer:
      "Yes. Cafes use Figit Table's menuless ordering system to clear morning register bottlenecks while keeping walk-up takeaway counter ordering running smoothly alongside seated tables.",
  },
];

export default function FigitTablePage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Figit Table", path: "/figit-table" },
  ]);
  const productJsonLd = buildFigitTableProductJsonLd();

  return (
    <main className="min-h-screen">
      <PageTracker path="/figit-table" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(productJsonLd),
        }}
      /><script async src="https://www.googletagmanager.com/gtm.js?id=GTM-W74C8TN8"></script>
      <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
      </script>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-28 sm:pt-32 pb-24 space-y-20">
        {/* ── Hero Section ─────────────────────────────────────────────── */}
        <section className="max-w-4xl space-y-6">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
              { name: "Figit Table", path: "/figit-table" },
            ]}
          />
          <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/80 text-xs font-mono text-muted-foreground uppercase tracking-wider">
            <span>Figit Core Service</span>
            <span aria-hidden="true">·</span>
            <span>{BRAND.motto}</span>
          </p>
          <h1 className="font-extrabold tracking-tight text-foreground">
            FIGIT Table: Secure QR Code Ordering System for Restaurants &amp;
            Cafes
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-foreground-secondary">
            Modernize dining operations with Figit Table, a fast,{" "}
            <strong className="text-foreground font-semibold">
              QR code ordering system for restaurants
            </strong>{" "}
            and{" "}
            <strong className="text-foreground font-semibold">
              contactless table ordering software
            </strong>{" "}
            engineered for zero guest friction. Guests scan a signed table QR
            plaque, browse a responsive menuless web menu in seconds, and send
            verified orders straight to your kitchen or counter display—with
            zero app downloads.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
            <TrackableCtaLink
              href="/contact?product=figit-table"
              label="Book a Free Figit Table Demo"
              trackingProduct="figit-table"
              location="figit-table-hero"
              className="inline-flex items-center justify-center min-h-[46px] px-7 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary-hover transition-colors shadow-md"
            />
            <Link
              href="/figit-table/qr-ordering-roi-and-pos-workflow"
              className="inline-flex items-center justify-center min-h-[46px] px-7 py-3 rounded-xl border border-border bg-card/80 text-foreground text-sm font-medium hover:bg-muted transition-colors"
            >
              Calculate QR Ordering ROI
            </Link>
          </div>
        </section>

        {/* ── Live Order Flow Diagram ──────────────────────────────────── */}
        <section className="space-y-4">
          <h2 className="font-bold tracking-tight text-foreground">
            How Does Figit Table Route QR Orders From Table to Kitchen?
          </h2>
          <p className="rounded-xl border border-primary/25 bg-primary/5 p-4 text-sm sm:text-base font-medium text-foreground leading-relaxed max-w-4xl">
            When a guest scans a signed table QR plaque, Figit Table opens an
            edge-cached mobile menu bound to that exact table, validates prices
            and modifiers server-side, and streams confirmed tickets over
            WebSockets directly to kitchen and counter displays in real time.
          </p>
          <figure className="rounded-2xl border border-border bg-card/80 backdrop-blur-xl p-4 sm:p-6 space-y-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/figit-table-qr-ordering-flow.svg"
              alt="Figit Table four-stage QR code ordering system flow from table scan to kitchen display"
              width={960}
              height={420}
              loading="lazy"
              className="w-full h-auto rounded-xl border border-border/60"
            />
            <figcaption className="text-xs text-muted-foreground font-mono">
              End-to-end Figit Table architecture: HMAC-signed QR scan → sub-1.2s
              web menu → server price verification → live kitchen display.
            </figcaption>
          </figure>
        </section>

        {/* ── Key Capabilities Grid ────────────────────────────────────── */}
        <section className="space-y-6">
          <div className="space-y-2 max-w-3xl">
            <h2 className="font-bold tracking-tight text-foreground">
              Why Do Restaurants and Cafes Switch to Contactless Table Ordering
              Software?
            </h2>
            <p className="rounded-xl border border-primary/25 bg-primary/5 p-4 text-sm sm:text-base font-medium text-foreground leading-relaxed">
              Contactless table ordering software eliminates wait times for menus
              and shared POS terminals, reduces verbal modifier errors, lifts
              average check size by 12 to 20 percent through visual add-ons, and
              lets floor staff spend peak hours delivering warm hospitality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                title: "Menuless Instant Web Menu",
                body: "Edge-cached categories, dietary badges, allergen filters, and live 86/sold-out toggles load in under 1.2 seconds on standard mobile networks—never forcing guests to pinch-and-zoom a PDF.",
              },
              {
                title: "Direct Kitchen & Counter Displays",
                body: "Orders fire cleanly to espresso bars, cold stations, or hot prep screens tagged with verified table numbers, modifier notes, and timestamps so cooks never decipher handwriting.",
              },
              {
                title: "Cryptographic Table Security",
                body: "HMAC-SHA256 signed QR tokens, per-table rate limits, idempotent checkouts, and server-side catalog pricing stop prank orders and payload tampering before hitting your kitchen.",
              },
              {
                title: "Zero App Download Friction",
                body: "Every guest scans with their built-in iOS or Android camera and orders straight from Safari or Chrome—driving 3x higher adoption than native restaurant apps.",
              },
              {
                title: "Instant Second-Round Ordering",
                body: "Seated diners and patio guests add extra drinks, sides, or desserts with two taps without flagging down a server during Friday rush.",
              },
              {
                title: "Multi-Venue Cloud Reliability",
                body: "Built on Figit's multi-tenant PostgreSQL Row-Level Security and 99.99% uptime cloud topology so weekend dinner spikes stay fast across every dining room.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-border bg-card/85 backdrop-blur-xl p-6 space-y-2.5"
              >
                <h3 className="text-base font-semibold text-foreground">
                  {card.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Comparison Table ─────────────────────────────────────────── */}
        <section className="space-y-4">
          <div className="space-y-2 max-w-3xl">
            <h2 className="font-bold tracking-tight text-foreground">
              How Does Figit Table Compare to Paper Menus and Native Apps?
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Evaluating ordering workflows across guest friction, kitchen
              accuracy, security, and total monthly operating cost.
            </p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-border bg-card/85 backdrop-blur-xl">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="p-4 font-semibold text-foreground">
                    Capability
                  </th>
                  <th className="p-4 font-semibold text-foreground">
                    Paper Menus + POS Queue
                  </th>
                  <th className="p-4 font-semibold text-foreground">
                    Custom Native App
                  </th>
                  <th className="p-4 font-semibold text-foreground">
                    Figit Table QR System
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row[0]}
                    className="border-b border-border last:border-b-0"
                  >
                    <td className="p-4 font-medium text-foreground">
                      {row[0]}
                    </td>
                    <td className="p-4 text-muted-foreground">{row[1]}</td>
                    <td className="p-4 text-muted-foreground">{row[2]}</td>
                    <td className="p-4 text-foreground font-medium">
                      {row[3]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── Transparent Pricing Block (Matches Offer JSON-LD) ────────── */}
        <section
          aria-labelledby="figit-table-pricing-heading"
          className="rounded-2xl border border-primary/30 bg-card/90 backdrop-blur-xl p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
        >
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs tracking-[0.22em] text-primary uppercase">
              No-Cost Live Walkthrough
            </p>
            <h2
              id="figit-table-pricing-heading"
              className="text-2xl sm:text-3xl font-bold text-foreground"
            >
              Free Live Demo — Custom Setup for Your Venue
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Booking a Figit Table demo costs nothing—zero credit card, zero
              setup fee to explore the platform. Every rollout includes
              unlimited menu items, custom modifier groups, cryptographic signed
              table QR plaques, real-time kitchen and counter display routing,
              and 48-hour venue onboarding as part of{" "}
              <Link
                href="/services"
                className="text-foreground underline underline-offset-4 hover:text-primary"
              >
                Figit&apos;s full B2B service suite
              </Link>
              .
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-foreground pt-1">
              <li>✓ Unlimited tables &amp; signed QR tokens</li>
              <li>✓ Live 86 / sold-out dish toggles</li>
              <li>✓ Multi-station kitchen &amp; bar routing</li>
              <li>✓ Zero per-order commission surprises</li>
            </ul>
          </div>
          <div className="shrink-0 flex flex-col gap-3 w-full lg:w-auto">
            <TrackableCtaLink
              href="/contact?product=figit-table"
              label="Book a Free Demo"
              trackingProduct="figit-table"
              location="figit-table-pricing"
              className="inline-flex items-center justify-center min-h-[48px] px-8 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary-hover transition-colors shadow-md text-center"
            />
            <p className="text-xs text-muted-foreground font-mono text-center">
              $0 demo · No obligation
            </p>
          </div>
        </section>

        {/* ── Supporting Figit Table Cluster Guides ────────────────────── */}
        <section className="space-y-6">
          <div className="space-y-2 max-w-3xl">
            <p className="font-mono text-xs tracking-[0.22em] text-muted-foreground uppercase">
              48-Hour Venue Onboarding
            </p>
            <h2 className="font-bold tracking-tight text-foreground">
              How Do Restaurants and Cafes Launch Figit Table in Three Steps?
            </h2>
            <p className="rounded-xl border border-primary/25 bg-primary/5 p-4 text-sm sm:text-base font-medium text-foreground leading-relaxed">
              Venues launch Figit Table in three steps: import your categories,
              modifiers, and allergen flags; generate cryptographically signed
              table QR plaques for indoor and patio seating; and open the live
              kitchen and counter order display in any browser—going from signup
              to first scanned table order within 48 hours.
            </p>
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <li className="rounded-xl border border-border bg-card/80 p-5 space-y-1.5">
                <span className="font-mono text-xs text-primary uppercase">
                  Step 01 · Menu Setup
                </span>
                <p className="text-sm font-semibold text-foreground">
                  Configure Categories &amp; Modifiers
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Organize food, espresso, and cocktail stations with clear
                  dietary badges, optional upsells, and one-click 86 sold-out
                  controls.
                </p>
              </li>
              <li className="rounded-xl border border-border bg-card/80 p-5 space-y-1.5">
                <span className="font-mono text-xs text-primary uppercase">
                  Step 02 · Signed Plaques
                </span>
                <p className="text-sm font-semibold text-foreground">
                  Print Signed Table QR Codes
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Export high-contrast vector plaques mapped to every dining
                  table, booth, bar seat, and patio zone with HMAC tamper
                  protection.
                </p>
              </li>
              <li className="rounded-xl border border-border bg-card/80 p-5 space-y-1.5">
                <span className="font-mono text-xs text-primary uppercase">
                  Step 03 · Live Kitchen Stream
                </span>
                <p className="text-sm font-semibold text-foreground">
                  Route Orders Straight to Prep
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Guests scan and confirm carts in Safari or Chrome while
                  kitchen and counter monitors display verified tickets with
                  exact table numbers.
                </p>
              </li>
            </ol>
          </div>
        </section>

        {/* ── Supporting Figit Table Cluster Guides ────────────────────── */}
        <section className="space-y-6">
          <div className="space-y-2 max-w-3xl">
            <p className="font-mono text-xs tracking-[0.22em] text-muted-foreground uppercase">
              Deep-Dive Architecture &amp; ROI Guides
            </p>
            <h2 className="font-bold tracking-tight text-foreground">
              Explore Figit Table Capabilities in Detail
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {FIGIT_TABLE_CLUSTERS.map((cluster) => (
              <article
                key={cluster.slug}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card/85 backdrop-blur-xl p-6 space-y-4 hover:border-primary/40 transition-colors"
              >
                <div className="space-y-2">
                  <p className="font-mono text-xs text-primary uppercase">
                    {cluster.readTime}
                  </p>
                  <h3 className="text-base font-semibold text-foreground leading-snug">
                    {cluster.h1}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {cluster.description}
                  </p>
                </div>
                <Link
                  href={cluster.path}
                  className="text-xs font-semibold text-primary hover:underline underline-offset-4 py-1"
                >
                  Read full technical guide →
                </Link>
              </article>
            ))}
          </div>

          <div className="rounded-xl border border-border bg-card/70 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              Looking for a step-by-step hospitality rollout checklist? Read our
              editorial guide:{" "}
              <Link
                href="/blog/qr-code-ordering-system-for-restaurants-guide"
                className="text-foreground font-medium underline underline-offset-4 hover:text-primary"
              >
                How a QR Code Ordering System for Restaurants Works End-to-End
              </Link>
              .
            </p>
            <Link
              href="/blog"
              className="text-xs font-mono text-primary hover:underline underline-offset-4 shrink-0"
            >
              Browse Engineering Blog →
            </Link>
          </div>
        </section>

        {/* ── SSR FAQs ─────────────────────────────────────────────────── */}
        <section className="max-w-3xl space-y-6">
          <div className="space-y-2">
            <p className="font-mono text-xs tracking-[0.22em] text-muted-foreground uppercase">
              Common Questions
            </p>
            <h2 className="font-bold tracking-tight text-foreground">
              Frequently Asked Questions About Figit Table
            </h2>
          </div>
          <FaqAccordion items={FAQS} />
        </section>
      </div>
    </main>
  );
}
