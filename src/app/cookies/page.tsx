import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageTracker } from "@/components/PageTracker";
import { BRAND } from "@/lib/site-config";

export default function CookiesPolicyPage() {
  return (
    <main className="min-h-screen">
      <PageTracker path="/cookies" />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 pt-28 sm:pt-32 pb-24 space-y-12">
        <section className="space-y-4">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Cookie Policy", path: "/cookies" },
            ]}
          />
          <p className="font-mono text-xs tracking-[0.25em] text-muted-foreground uppercase">
            Legal &amp; Consent Controls
          </p>
          <h1 className="font-extrabold tracking-tight text-foreground">
            FIGIT Cookie Policy
          </h1>
          <p className="text-sm text-muted-foreground font-mono">
            Effective Date: December 18, 2026
          </p>
          <div className="h-px w-24 bg-border" />
        </section>

        <section className="space-y-8 backdrop-blur-xl py-8 sm:py-10 border border-border rounded-2xl px-6 sm:px-10 bg-card/80 text-muted-foreground leading-relaxed text-sm sm:text-base">
          <p className="text-foreground">
            This Cookie Policy explains how {BRAND.name} uses essential browser
            storage and optional consent-gated analytics cookies when you browse
            our website or evaluate{" "}
            <Link
              href="/figit-table"
              className="text-foreground underline underline-offset-4 hover:text-primary"
            >
              Figit Table
            </Link>
            .
          </p>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              1. What Technologies We Use
            </h2>
            <p>
              Websites commonly store small pieces of state via HTTP cookies or
              browser local storage. At {BRAND.name}, we strictly separate
              essential preference storage from optional analytics measurement.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              2. Essential Storage vs. Consent-Gated Analytics
            </h2>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong className="text-foreground">
                  Essential Preference Storage:
                </strong>{" "}
                We store the{" "}
                <code className="text-foreground font-mono text-xs">
                  cookie-consent
                </code>{" "}
                key and theme preference in{" "}
                <code className="text-foreground font-mono text-xs">
                  localStorage
                </code>{" "}
                so the site honors your privacy selection and visual mode
                across page loads.
              </li>
              <li>
                <strong className="text-foreground">
                  Consent-Gated Google Analytics 4 (GA4):
                </strong>{" "}
                When a GA4 measurement ID is configured in our deployment
                environment, GA4 scripts are only injected into the page after
                you explicitly select &ldquo;Accept All&rdquo;. All GA4 tracking
                is configured with IP anonymization enabled.
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              3. Behavior of Accept vs. Reject
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-border bg-background/60 p-5 space-y-2">
                <p className="font-mono font-bold text-foreground uppercase text-xs tracking-wider flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full bg-emerald-500"
                    aria-hidden="true"
                  />
                  Accept All
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Sets{" "}
                  <code className="font-mono text-foreground">
                    cookie-consent=accepted
                  </code>{" "}
                  in local storage, activates GA4 (when configured), and enables
                  conversion event hooks such as demo requests and contact
                  submissions.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-background/60 p-5 space-y-2">
                <p className="font-mono font-bold text-foreground uppercase text-xs tracking-wider flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full bg-destructive"
                    aria-hidden="true"
                  />
                  Reject All (Decline)
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Sets{" "}
                  <code className="font-mono text-foreground">
                    cookie-consent=declined
                  </code>{" "}
                  in local storage solely to remember your refusal. No GA4
                  scripts load and no analytics events are emitted.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              4. Updating or Revoking Consent
            </h2>
            <p>
              You can reopen the consent banner at any time using the
              &ldquo;Cookie Settings&rdquo; control in the site footer, or clear
              site storage in your browser settings. For privacy questions,
              contact{" "}
              <a
                href={`mailto:${BRAND.privacyEmail}`}
                className="text-foreground underline underline-offset-4 font-mono"
              >
                {BRAND.privacyEmail}
              </a>{" "}
              or review our{" "}
              <Link
                href="/privacy"
                className="text-foreground underline underline-offset-4 hover:text-primary"
              >
                Privacy Policy
              </Link>{" "}
              and{" "}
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
