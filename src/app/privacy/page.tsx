import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageTracker } from "@/components/PageTracker";
import { BRAND } from "@/lib/site-config";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen">
      <PageTracker path="/privacy" />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 pt-28 sm:pt-32 pb-24 space-y-12">
        <section className="space-y-4">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Privacy Policy", path: "/privacy" },
            ]}
          />
          <p className="font-mono text-xs tracking-[0.25em] text-muted-foreground uppercase">
            Legal &amp; Compliance
          </p>
          <h1 className="font-extrabold tracking-tight text-foreground">
            FIGIT Privacy Policy
          </h1>
          <p className="text-sm text-muted-foreground font-mono">
            Effective Date: December 18, 2026
          </p>
          <div className="h-px w-24 bg-border" />
        </section>

        <section className="space-y-8 backdrop-blur-xl py-8 sm:py-10 border border-border rounded-2xl px-6 sm:px-10 bg-card/80 text-muted-foreground leading-relaxed text-sm sm:text-base">
          <p className="text-foreground">
            {BRAND.name} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or
            &ldquo;us&rdquo;) is a global remote-first B2B technology and
            software engineering company founded in {BRAND.foundingYear}. This
            Privacy Policy describes how we collect, use, and protect personal
            information across our website, consulting inquiries, and{" "}
            <Link
              href="/figit-table"
              className="text-foreground underline underline-offset-4 hover:text-primary"
            >
              Figit Table
            </Link>{" "}
            platform in alignment with the{" "}
            <strong className="text-foreground">
              General Data Protection Regulation (GDPR)
            </strong>
            , the{" "}
            <strong className="text-foreground">
              California Consumer Privacy Act (CCPA)
            </strong>
            , and the{" "}
            <strong className="text-foreground">
              Digital Personal Data Protection (DPDP) Act, 2023
            </strong>
            .
          </p>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              1. Data Controller &amp; Global Operations
            </h2>
            <p>
              {BRAND.name} operates globally as a remote-first B2B software
              provider. Privacy inquiries, access requests, and deletion
              requests are handled directly by our privacy engineering team.
            </p>
            <div className="rounded-xl border border-border bg-background/60 p-4 font-mono text-xs text-muted-foreground space-y-1.5">
              <p className="font-bold text-foreground">
                {BRAND.legalName} ({BRAND.operatingModel})
              </p>
              <p>Coverage: {BRAND.areaServed}</p>
              <p>
                Privacy Contact:{" "}
                <a
                  href={`mailto:${BRAND.privacyEmail}`}
                  className="text-foreground underline underline-offset-4"
                >
                  {BRAND.privacyEmail}
                </a>
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              2. Information We Collect
            </h2>
            <p>
              We minimize personal data collection to only what is strictly
              needed to respond to B2B inquiries, deliver Figit Table demos,
              and operate our services reliably:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-foreground">
                  Inquiry &amp; Contact Submissions:
                </strong>{" "}
                Company or venue name, work email address, selected service or
                product track, deployment scale, and project brief details
                submitted via our{" "}
                <Link
                  href="/contact"
                  className="text-foreground underline underline-offset-4 hover:text-primary"
                >
                  Contact page
                </Link>
                .
              </li>
              <li>
                <strong className="text-foreground">
                  Consent-Gated Analytics Events:
                </strong>{" "}
                Page views and conversion events (such as form submissions or
                demo requests) transmitted to Google Analytics 4 only when a
                measurement ID is configured and you explicitly click
                &ldquo;Accept All&rdquo; in our consent banner.
              </li>
              <li>
                <strong className="text-foreground">
                  Essential Browser Preferences:
                </strong>{" "}
                Local browser storage keys recording your cookie consent choice
                and light/dark theme preference.
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              3. Consent-Gated Analytics &amp; Cookies
            </h2>
            <p>
              By default, third-party analytics scripts do not load when you
              visit {BRAND.name}. Google Analytics 4 scripts and conversion event
              helpers activate strictly after explicit opt-in consent is stored
              in your browser. If you decline consent, no analytics cookies or
              behavioral events are recorded. See our{" "}
              <Link
                href="/cookies"
                className="text-foreground underline underline-offset-4 hover:text-primary"
              >
                Cookie Policy
              </Link>{" "}
              for exact technical details.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              4. Legal Basis &amp; Retention
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-foreground">Explicit Consent:</strong>{" "}
                Optional analytics measurement and conversion attribution,
                revocable at any time via Cookie Settings in the footer.
              </li>
              <li>
                <strong className="text-foreground">
                  Pre-Contractual &amp; Contractual Necessity:
                </strong>{" "}
                Preparing 48-hour technical scopes, scheduling Figit Table
                demonstrations, and fulfilling active engineering agreements.
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              5. Your Privacy Rights
            </h2>
            <p>
              Depending on your jurisdiction under GDPR, CCPA, or the DPDP Act
              2023, you have the right to access, correct, export, or request
              erasure of your personal information, as well as withdraw
              analytics consent at any time. To exercise any right, email{" "}
              <a
                href={`mailto:${BRAND.privacyEmail}`}
                className="text-foreground underline underline-offset-4 font-mono"
              >
                {BRAND.privacyEmail}
              </a>
              . We respond to verified requests within 30 days. For service
              governance, also review our{" "}
              <Link
                href="/terms"
                className="text-foreground underline underline-offset-4 hover:text-primary"
              >
                Terms of Service
              </Link>
              .
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
