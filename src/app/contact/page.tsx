import { Suspense } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactIntakeClient } from "@/components/ContactIntakeClient";
import { PageTracker } from "@/components/PageTracker";
import { BRAND } from "@/lib/site-config";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-transparent">
      <PageTracker path="/contact" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-28 sm:pt-32 pb-24 space-y-10">
        <section className="max-w-3xl space-y-4">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ]}
          />
          <p className="font-mono text-xs tracking-[0.25em] text-muted-foreground uppercase">
            Contact {BRAND.name} · {BRAND.motto}
          </p>
          <h1 className="font-extrabold tracking-tight text-foreground">
            Contact FIGIT — Book a Free Figit Table Demo or Scope Your B2B Build
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            Connect directly with Figit&apos;s engineering team to launch a
            contactless QR code ordering rollout on Figit Table or request a
            48-hour architecture plan for SaaS, IaaS, web development,
            automation, MVP, or SEO engagements.
          </p>
        </section>

        <Suspense
          fallback={
            <div className="rounded-2xl border border-border bg-card/60 p-8 text-sm text-muted-foreground font-mono">
              Loading intake form...
            </div>
          }
        >
          <ContactIntakeClient />
        </Suspense>
      </div>
    </main>
  );
}
