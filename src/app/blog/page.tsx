import { Suspense } from "react";
import { BlogDirectoryClient } from "@/components/BlogDirectoryClient";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageTracker } from "@/components/PageTracker";
import {
  buildBlogCollectionJsonLd,
  buildBreadcrumbJsonLd,
  serializeJsonLd,
} from "@/lib/schema";
import { BRAND } from "@/lib/site-config";

const DESCRIPTION =
  "Explore Figit engineering guides on QR code ordering systems, multi-tenant SaaS, MVP launches, IaaS reliability, workflow automation, and technical GEO/SEO.";

export default function BlogPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]);
  const blogCollectionJsonLd = buildBlogCollectionJsonLd(DESCRIPTION);

  return (
    <main className="min-h-screen">
      <PageTracker path="/blog" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(blogCollectionJsonLd),
        }}
      /><script async src="https://www.googletagmanager.com/gtm.js?id=GTM-W74C8TN8"></script>
        <script>
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
        </script>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-28 sm:pt-32 pb-24 space-y-12">
        <section className="max-w-3xl space-y-4">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
            ]}
          />
          <p className="font-mono text-xs tracking-[0.25em] text-muted-foreground uppercase">
            {BRAND.name} Research &amp; Engineering · {BRAND.motto}
          </p>
          <h1 className="font-extrabold tracking-tight text-foreground">
            FIGIT Engineering Insights: SaaS, Cloud Infrastructure, SEO &amp; QR
            Tech
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
            Deep architectural guides from {BRAND.name} engineers covering
            multi-tenant SaaS isolation, high-availability IaaS clouds,
            workflow automation, B2B MVP execution, technical GEO/SEO, and{" "}
            Figit Table restaurant QR ordering systems.
          </p>
        </section>

        <Suspense
          fallback={
            <div className="rounded-2xl border border-border bg-card/60 p-8 text-sm text-muted-foreground font-mono">
              Loading engineering articles...
            </div>
          }
        >
          <BlogDirectoryClient />
        </Suspense>
      </div>
    </main>
  );
}
