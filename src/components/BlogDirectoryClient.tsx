"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { AUTHORS } from "@/lib/content/authors";
import { BLOG_POSTS } from "@/lib/content/blog-posts";
import { FIGIT_TABLE_CLUSTERS } from "@/lib/content/figit-table-clusters";
import { trackNewsletterSubscribe } from "@/lib/tracking";

const CATEGORIES = [
  "All Posts",
  "Figit Table",
  "SaaS Engineering",
  "IaaS Cloud",
  "MVP & Product",
  "Automation",
  "SEO & GEO",
] as const;

export function BlogDirectoryClient() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>("All Posts");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const filteredPosts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        selectedCategory === "All Posts" || post.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      return (
        post.h1.toLowerCase().includes(normalized) ||
        post.description.toLowerCase().includes(normalized) ||
        post.primaryKeyword.toLowerCase().includes(normalized) ||
        post.keywords.some((k) => k.toLowerCase().includes(normalized))
      );
    });
  }, [query, selectedCategory]);

  const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    trackNewsletterSubscribe("blog_directory");
    setNewsletterSubscribed(true);
  };

  return (
    <div className="space-y-14">
      {/* ── Search & Category Filters ─────────────────────────────────── */}
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row gap-3">
          <label htmlFor="blog-search" className="sr-only">
            Search engineering articles
          </label>
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides (e.g., QR code ordering, multi-tenant SaaS, IaaS, SEO)..."
            className="w-full sm:max-w-md min-h-[44px] bg-input/20 border border-input rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary focus:ring-1 focus:ring-ring transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-border bg-card/80 text-xs font-medium text-foreground hover:bg-muted transition-colors cursor-pointer"
            >
              Clear Search
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2.5">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-mono tracking-wide transition-colors cursor-pointer ${
                  active
                    ? "bg-primary text-primary-foreground font-semibold"
                    : "bg-card/80 text-muted-foreground border border-border hover:bg-muted hover:text-foreground"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Articles Grid ─────────────────────────────────────────────── */}
      {filteredPosts.length === 0 ? (
        <div className="rounded-2xl border border-border bg-card/70 p-10 text-center space-y-3">
          <p className="text-sm font-mono text-muted-foreground">
            No engineering guides matched &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All Posts");
            }}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPosts.map((post) => {
            const author = AUTHORS[post.authorId];
            return (
              <article
                key={post.slug}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-card/85 backdrop-blur-xl overflow-hidden hover:border-primary/40 transition-colors"
              >
                <Link
                  href={post.path}
                  className="flex flex-col flex-1 p-6 space-y-4 focus:outline-none"
                >
                  <div className="space-y-2 border-b border-border pb-4">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-muted-foreground">
                      <span>{post.category}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="text-lg font-semibold text-foreground leading-snug group-hover:text-primary transition-colors">
                      {post.h1}
                    </h2>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                    {post.description}
                  </p>

                  <div className="pt-2 flex items-center justify-between text-xs text-muted-foreground font-mono">
                    <span>{author.name}</span>
                    <time dateTime={post.dateModified}>{post.dateModified}</time>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      )}

      {/* ── Figit Table Cluster Spotlight ─────────────────────────────── */}
      <section className="rounded-2xl border border-border bg-card/75 backdrop-blur-xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
              Product Documentation Cluster
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              Figit Table QR Ordering Deep Dives
            </h2>
          </div>
          <Link
            href="/figit-table"
            className="text-sm font-medium text-primary hover:underline underline-offset-4"
          >
            Visit Figit Table Product Hub →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {FIGIT_TABLE_CLUSTERS.map((cluster) => (
            <Link
              key={cluster.slug}
              href={cluster.path}
              className="rounded-xl border border-border bg-background/60 p-5 space-y-2 hover:border-primary/40 transition-colors"
            >
              <p className="font-mono text-xs text-primary uppercase">
                {cluster.readTime}
              </p>
              <h3 className="text-base font-semibold text-foreground leading-snug">
                {cluster.h1}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {cluster.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Newsletter CTA ────────────────────────────────────────────── */}
      <section className="rounded-2xl border border-border bg-card/85 backdrop-blur-xl p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-lg">
          <p className="font-mono text-xs tracking-[0.22em] text-muted-foreground uppercase">
            Engineering Dispatch
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
            Subscribe to Figit Engineering Briefs
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Receive practical notes on multi-tenant SaaS, cloud reliability,
            technical SEO/GEO, and Figit Table hospitality engineering.
          </p>
        </div>

        <form
          onSubmit={handleNewsletterSubmit}
          className="w-full lg:w-auto flex flex-col sm:flex-row gap-3"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Work email for engineering updates
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            placeholder="engineer@company.com"
            className="min-h-[46px] bg-input/20 border border-input text-foreground placeholder:text-muted-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary w-full sm:w-64"
          />
          <button
            type="submit"
            disabled={newsletterSubscribed}
            className="shrink-0 inline-flex justify-center items-center min-h-[46px] px-7 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary-hover transition-colors shadow-md disabled:opacity-60 cursor-pointer"
          >
            {newsletterSubscribed ? "Subscribed ✓" : "Subscribe"}
          </button>
        </form>
      </section>
    </div>
  );
}
