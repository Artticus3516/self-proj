import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-28">
      <div className="text-center space-y-6 max-w-lg rounded-2xl border border-border bg-card/80 backdrop-blur-xl p-8 sm:p-12">
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground uppercase">
          Error 404 — Route Not Found
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
          Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          The page you requested does not exist or has moved. Explore our B2B
          engineering services, Figit Table QR code ordering system, or return
          to the Figit homepage.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold tracking-wide transition-colors hover:bg-primary-hover shadow-sm"
          >
            Return Home
          </Link>
          <Link
            href="/figit-table"
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-xl border border-border bg-secondary text-secondary-foreground text-sm font-medium transition-colors hover:bg-muted"
          >
            Explore Figit Table
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-xl border border-border bg-secondary text-secondary-foreground text-sm font-medium transition-colors hover:bg-muted"
          >
            View Services
          </Link>
        </div>
      </div>
    </main>
  );
}
