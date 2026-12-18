import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageTracker } from "@/components/PageTracker";
import { BRAND } from "@/lib/site-config";

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen">
      <PageTracker path="/terms" />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 pt-28 sm:pt-32 pb-24 space-y-12">
        <section className="space-y-4">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Terms of Service", path: "/terms" },
            ]}
          />
          <p className="font-mono text-xs tracking-[0.25em] text-muted-foreground uppercase">
            Legal &amp; Commercial Governance
          </p>
          <h1 className="font-extrabold tracking-tight text-foreground">
            FIGIT Terms of Service
          </h1>
          <p className="text-sm text-muted-foreground font-mono">
            Effective Date: December 18, 2026
          </p>
          <div className="h-px w-24 bg-border" />
        </section>

        <section className="space-y-8 backdrop-blur-xl py-8 sm:py-10 border border-border rounded-2xl px-6 sm:px-10 bg-card/80 text-muted-foreground leading-relaxed text-sm sm:text-base">
          <p className="text-foreground">
            These Terms of Service govern your access to the {BRAND.name}{" "}
            website, B2B software engineering and cloud infrastructure
            consulting services, and the{" "}
            <Link
              href="/figit-table"
              className="text-foreground underline underline-offset-4 hover:text-primary"
            >
              Figit Table
            </Link>{" "}
            QR code ordering platform. By accessing our site or submitting a
            project brief, you agree to these terms.
          </p>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              1. Scope of Services &amp; Statements of Work
            </h2>
            <p>
              Custom B2B engineering engagements—including IaaS infrastructure,
              multi-tenant SaaS builds, custom web development, workflow
              automation, MVP development, and technical SEO—are governed by
              mutually executed Statements of Work (SOW) specifying deliverables,
              milestones, fees, and service level agreements (SLAs).
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              2. Figit Table SaaS Platform Terms
            </h2>
            <p>
              Hospitality operators subscribing to Figit Table receive a
              non-exclusive, revocable license to deploy table-specific QR code
              ordering workflows for their authorized venues under the terms of
              their agreed order form (initial live demos are free). Venue
              operators remain responsible for menu accuracy, pricing, allergen
              disclosures, and fulfillment of customer orders.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              3. Intellectual Property Rights
            </h2>
            <p>
              Unless otherwise specified in an executed SOW, custom application
              code commissioned and paid for under a client B2B contract is
              assigned to the client upon final milestone payment, while{" "}
              {BRAND.name} retains ownership of pre-existing tooling, reusable
              templates, and the proprietary Figit Table platform.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              4. Acceptable Use &amp; Security
            </h2>
            <p>
              You agree not to probe, tamper with, scrape beyond published{" "}
              <code className="font-mono text-xs text-foreground">
                robots.txt
              </code>{" "}
              rules, spoof signed QR table sessions, or disrupt the availability
              of Figit systems.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              5. Limitation of Liability &amp; Contact
            </h2>
            <p>
              To the maximum extent permitted by applicable law, {BRAND.name}{" "}
              provides public website materials &ldquo;as is&rdquo; without
              implied warranties, and total liability under any commercial
              engagement is governed by the executed SOW or SaaS subscription
              agreement. For legal notices or questions, contact{" "}
              <a
                href={`mailto:${BRAND.contactEmail}`}
                className="text-foreground underline underline-offset-4 font-mono"
              >
                {BRAND.contactEmail}
              </a>{" "}
              and review our{" "}
              <Link
                href="/privacy"
                className="text-foreground underline underline-offset-4 hover:text-primary"
              >
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link
                href="/cookies"
                className="text-foreground underline underline-offset-4 hover:text-primary"
              >
                Cookie Policy
              </Link>
              .
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
