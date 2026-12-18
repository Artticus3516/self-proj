import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageTracker } from "@/components/PageTracker";
import { TrackableCtaLink } from "@/components/TrackableCtaLink";
import { AUTHORS } from "@/lib/content/authors";
import type { ArticleDocument } from "@/lib/content/types";
import type { BreadcrumbItem } from "@/lib/schema";
import { BRAND } from "@/lib/site-config";

export function ArticleLayout({
  article,
  breadcrumbs,
}: {
  article: ArticleDocument;
  breadcrumbs: BreadcrumbItem[];
}) {
  const author = AUTHORS[article.authorId];

  return (
    <main className="min-h-screen">
      <PageTracker path={article.path} />
      <article className="mx-auto max-w-4xl px-4 sm:px-6 pt-28 sm:pt-32 pb-24 space-y-14">
        {/* ── Header & E-E-A-T Byline ──────────────────────────────────── */}
        <header className="space-y-5">
          <Breadcrumbs items={breadcrumbs} />
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-muted-foreground uppercase tracking-wider">
            <span className="px-2.5 py-1 rounded-md border border-border bg-card/80 text-foreground">
              {article.category}
            </span>
            <span>{article.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>
              Published{" "}
              <time dateTime={article.datePublished}>
                {article.datePublished}
              </time>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Updated{" "}
              <time dateTime={article.dateModified}>{article.dateModified}</time>
            </span>
          </div>

          <h1 className="font-extrabold tracking-tight text-foreground">
            {!/figit/i.test(article.h1) && (
              <span className="block font-mono text-xs sm:text-sm font-semibold tracking-[0.22em] text-primary uppercase mb-2">
                FIGIT
              </span>
            )}
            {article.h1}
          </h1>

          {/* Author Bio Card for E-E-A-T */}
          <div className="rounded-2xl border border-border bg-card/80 backdrop-blur-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-foreground">
                By {author.name} — {author.role}
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {author.credentials}
              </p>
            </div>
            <Link
              href={article.pillarPath}
              className="shrink-0 inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-xl border border-border bg-background/60 text-xs font-medium text-foreground hover:bg-muted transition-colors"
            >
              {article.pillarLabel} Hub →
            </Link>
          </div>
        </header>

        {/* ── Intro (Primary Keyword in First 100 Words) ──────────────── */}
        <section className="space-y-4 text-base sm:text-lg leading-relaxed text-foreground-secondary">
          {article.introParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </section>

        {/* ── Architecture Diagram ────────────────────────────────────── */}
        <figure className="rounded-2xl border border-border bg-card/80 backdrop-blur-xl p-4 sm:p-6 space-y-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.diagram.src}
            alt={article.diagram.alt}
            width={article.diagram.width}
            height={article.diagram.height}
            loading="lazy"
            className="w-full h-auto rounded-xl border border-border/60"
          />
          <figcaption className="text-xs text-muted-foreground font-mono">
            {article.diagram.caption}
          </figcaption>
        </figure>

        {/* ── Core Technical Sections ─────────────────────────────────── */}
        <div className="space-y-12">
          {article.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="space-y-4 scroll-mt-24"
            >
              <h2 className="font-bold tracking-tight text-foreground">
                {section.heading}
              </h2>

              {/* 25–65 word direct-answer block for AEO / GEO */}
              <p className="rounded-xl border border-primary/25 bg-primary/5 p-4 text-sm sm:text-base font-medium text-foreground leading-relaxed">
                {section.directAnswer}
              </p>

              {section.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base text-muted-foreground leading-relaxed"
                >
                  {p}
                </p>
              ))}

              {section.listItems && section.listItems.length > 0 && (
                <div className="rounded-2xl border border-border bg-card/70 p-5 space-y-3">
                  {section.listTitle && (
                    <p className="text-sm font-semibold text-foreground">
                      {section.listTitle}
                    </p>
                  )}
                  <ul className="space-y-2 list-disc pl-5 text-sm text-muted-foreground leading-relaxed">
                    {section.listItems.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {section.subsections && section.subsections.length > 0 && (
                <div className="space-y-6 pt-2">
                  {section.subsections.map((sub) => (
                    <div
                      key={sub.heading}
                      className="border-l-2 border-border pl-4 sm:pl-5 space-y-2"
                    >
                      <h3 className="text-lg font-semibold text-foreground">
                        {sub.heading}
                      </h3>
                      <p className="text-sm sm:text-base font-medium text-foreground leading-relaxed">
                        {sub.directAnswer}
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {sub.body}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* ── Structured Comparison Table ─────────────────────────────── */}
        <section className="space-y-4">
          <h2 className="font-bold tracking-tight text-foreground">
            Technical Comparison Summary
          </h2>
          <p className="text-sm text-muted-foreground">
            {article.comparisonTable.caption}
          </p>
          <div className="overflow-x-auto rounded-2xl border border-border bg-card/85 backdrop-blur-xl">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  {article.comparisonTable.headers.map((header) => (
                    <th
                      key={header}
                      className="p-4 font-semibold text-foreground"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {article.comparisonTable.rows.map((row, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-border last:border-b-0"
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`p-4 ${
                          cIdx === 0
                            ? "font-medium text-foreground"
                            : "text-muted-foreground"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── SSR FAQ Section ─────────────────────────────────────────── */}
        <section className="space-y-6">
          <div className="space-y-2">
            <p className="font-mono text-xs tracking-[0.22em] text-muted-foreground uppercase">
              Common Questions
            </p>
            <h2 className="font-bold tracking-tight text-foreground">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion items={article.faqs} />
        </section>

        {/* ── Contextual Internal Links (5–8 links) ───────────────────── */}
        <section
          aria-labelledby="related-guides-heading"
          className="rounded-2xl border border-border bg-card/75 backdrop-blur-xl p-6 sm:p-8 space-y-5"
        >
          <div className="space-y-1">
            <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
              Continue Exploring {BRAND.name}
            </p>
            <h2
              id="related-guides-heading"
              className="text-xl font-bold text-foreground"
            >
              Related Architecture Guides &amp; Product Resources
            </h2>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {article.relatedLinks.map((link) => (
              <li
                key={link.href + link.label}
                className="rounded-xl border border-border bg-background/60 p-4 space-y-1.5"
              >
                <Link
                  href={link.href}
                  className="text-sm font-semibold text-primary hover:underline underline-offset-4"
                >
                  {link.label} →
                </Link>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {link.context}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Conversion CTA ──────────────────────────────────────────── */}
        <section className="rounded-2xl border border-border bg-card/90 backdrop-blur-xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
              {BRAND.motto}
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              {article.cta.heading}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {article.cta.body}
            </p>
          </div>
          <TrackableCtaLink
            href={article.cta.href}
            label={article.cta.buttonLabel}
            trackingProduct={article.cta.trackingProduct}
            serviceName={article.category}
            location={`article:${article.slug}`}
            className="shrink-0 inline-flex items-center justify-center min-h-[46px] px-7 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary-hover transition-colors shadow-md"
          />
        </section>
      </article>
    </main>
  );
}
