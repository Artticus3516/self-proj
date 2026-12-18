"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { BRAND } from "@/lib/site-config";
import {
  trackContactSubmit,
  trackFigitTableDemoRequest,
} from "@/lib/tracking";

const PROJECT_TRACKS = [
  "Figit Table (QR Ordering Demo)",
  "Multi-Tenant SaaS Engineering",
  "Cloud Infrastructure (IaaS)",
  "Custom Web Development & Interactive UI",
  "Workflow Automation",
  "B2B MVP Build",
  "Technical SEO, GEO & AEO",
] as const;

const SCALE_OPTIONS = [
  "Single Venue / MVP Launch",
  "Multi-Location / Growth Stage",
  "High-Availability Enterprise Cluster",
] as const;

type ContactResponse = {
  ok?: boolean;
  referenceId?: string;
  receivedAt?: string;
  track?: string;
  error?: string;
};

export function ContactIntakeClient() {
  const searchParams = useSearchParams();
  const isFigitTablePrefill = searchParams.get("product") === "figit-table";

  const [selectedTrack, setSelectedTrack] = useState<string>(
    isFigitTablePrefill
      ? "Figit Table (QR Ordering Demo)"
      : "Multi-Tenant SaaS Engineering"
  );
  const [selectedScale, setSelectedScale] = useState<string>(
    isFigitTablePrefill
      ? "Single Venue / MVP Launch"
      : "Multi-Location / Growth Stage"
  );
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [referenceId, setReferenceId] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          archReq: selectedTrack,
          scale: selectedScale,
          message,
        }),
      });

      const data = (await response.json()) as ContactResponse;

      if (!response.ok || !data.ok) {
        setStatus("error");
        setErrorMessage(
          data.error || "Unable to submit your brief. Please check all fields."
        );
        return;
      }

      setReferenceId(data.referenceId || "FIG-RECEIVED");
      setStatus("success");

      trackContactSubmit({
        requirement: selectedTrack,
        scale: selectedScale,
      });

      if (selectedTrack.includes("Figit Table")) {
        trackFigitTableDemoRequest("contact_form");
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "Network error while submitting your brief. Please try again."
      );
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
      {/* ── LEFT: Project & Demo Intake Form ───────────────────────────── */}
      <div className="rounded-2xl overflow-hidden border border-border bg-card/85 backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-border px-6 py-3.5">
          <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
            Project &amp; Figit Table Intake
          </span>
          <span className="font-mono text-xs text-emerald-500">TLS 1.3</span>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="pb-2 border-b border-border">
            <h2 className="text-lg font-semibold text-foreground">
              Request a Technical Scope or Product Demo
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Complete the fields below and our engineering team will reply with
              an architecture plan within 48 hours.
            </p>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-company"
              className="block text-xs font-medium text-muted-foreground uppercase tracking-wide"
            >
              Company or Venue Name
            </label>
            <input
              id="contact-company"
              name="name"
              required
              minLength={2}
              placeholder="Acme Hospitality or SaaS Inc."
              className="w-full min-h-[44px] bg-input/20 border border-input rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary focus:ring-1 focus:ring-ring transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-track"
              className="block text-xs font-medium text-muted-foreground uppercase tracking-wide"
            >
              Service or Product Track
            </label>
            <select
              id="contact-track"
              name="archReq"
              value={selectedTrack}
              onChange={(e) => setSelectedTrack(e.target.value)}
              className="w-full min-h-[44px] bg-input/20 border border-input rounded-lg px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-ring transition-colors cursor-pointer"
            >
              {PROJECT_TRACKS.map((track) => (
                <option
                  key={track}
                  value={track}
                  className="bg-popover text-popover-foreground"
                >
                  {track}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-scale"
              className="block text-xs font-medium text-muted-foreground uppercase tracking-wide"
            >
              Deployment Scale
            </label>
            <select
              id="contact-scale"
              name="scale"
              value={selectedScale}
              onChange={(e) => setSelectedScale(e.target.value)}
              className="w-full min-h-[44px] bg-input/20 border border-input rounded-lg px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-ring transition-colors cursor-pointer"
            >
              {SCALE_OPTIONS.map((scale) => (
                <option
                  key={scale}
                  value={scale}
                  className="bg-popover text-popover-foreground"
                >
                  {scale}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-email"
              className="block text-xs font-medium text-muted-foreground uppercase tracking-wide"
            >
              Work Email Address
            </label>
            <input
              id="contact-email"
              name="email"
              required
              type="email"
              placeholder="founder@company.com"
              className="w-full min-h-[44px] bg-input/20 border border-input rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary focus:ring-1 focus:ring-ring transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-message"
              className="block text-xs font-medium text-muted-foreground uppercase tracking-wide"
            >
              Project Brief or Demo Goals
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              minLength={5}
              rows={4}
              placeholder="Tell us about your target launch timeline, table count (for Figit Table), or cloud/SaaS architecture requirements..."
              className="w-full bg-input/20 border border-input rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary focus:ring-1 focus:ring-ring transition-colors resize-y"
            />
          </div>

          <div className="flex flex-col gap-3 pt-1">
            <button
              type="submit"
              disabled={status === "submitting" || status === "success"}
              className="self-start min-h-[46px] px-7 py-3 rounded-xl bg-primary hover:bg-primary-hover text-primary-foreground font-semibold text-sm transition-colors shadow-md disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {status === "submitting"
                ? "Submitting Brief..."
                : status === "success"
                ? "Brief Received ✓"
                : "Submit Brief"}
            </button>
            {status === "success" && (
              <p
                role="status"
                className="text-xs sm:text-sm text-emerald-500 font-medium"
              >
                Thank you. Reference{" "}
                <span className="font-mono">{referenceId}</span> logged for{" "}
                {selectedTrack} — our engineering team will reply within 48
                hours.
              </p>
            )}
            {status === "error" && (
              <p role="alert" className="text-xs sm:text-sm text-destructive">
                {errorMessage}
              </p>
            )}
          </div>
        </form>
      </div>

      {/* ── RIGHT: Global Remote-First Delivery Overview ───────────────── */}
      <div className="flex flex-col justify-between rounded-2xl border border-border bg-card/75 backdrop-blur-xl p-6 sm:p-8 space-y-8">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-muted/50 text-xs font-mono text-muted-foreground uppercase tracking-wider">
            <span
              className="w-2 h-2 rounded-full bg-emerald-500"
              aria-hidden="true"
            />
            Global Remote-First Engineering
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold leading-tight tracking-tight text-foreground">
            {BRAND.motto}
          </h2>

          <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
            Whether you are deploying{" "}
            <Link
              href="/figit-table"
              className="text-foreground underline underline-offset-4 hover:text-primary"
            >
              Figit Table QR code ordering
            </Link>{" "}
            across restaurant tables or scoping a multi-tenant SaaS or IaaS
            platform, our engineers respond directly with actionable
            architecture guidance.
          </p>

          <div className="grid grid-cols-3 gap-3">
            {[
              { val: "99.99%", label: "Uptime Target" },
              { val: "< 48h", label: "Scope Turnaround" },
              { val: "Free", label: "Demo Cost" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-border bg-muted/30 p-3 text-center"
              >
                <p className="text-base sm:text-lg font-bold text-foreground font-mono">
                  {stat.val}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-3 pt-2">
            <h3 className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
              Three-Step Onboarding Process
            </h3>
            <ol className="space-y-2.5 text-sm text-foreground">
              <li className="flex items-start gap-3">
                <span className="font-mono text-xs text-primary mt-0.5">01</span>
                <span>Submit your project brief or Figit Table venue count.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-mono text-xs text-primary mt-0.5">02</span>
                <span>
                  Receive a written technical scope and architecture outline
                  within 48 hours.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-mono text-xs text-primary mt-0.5">03</span>
                <span>
                  Launch with dedicated B2B engineering milestones or instant
                  Figit Table venue setup.
                </span>
              </li>
            </ol>
          </div>
        </div>

        <div className="pt-6 border-t border-border space-y-3">
          <p className="font-mono text-xs text-muted-foreground tracking-widest uppercase">
            Direct Engineering Channels
          </p>
          <div className="space-y-2 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs text-muted-foreground uppercase">
                Sales &amp; Scoping
              </span>
              <a
                href={`mailto:${BRAND.contactEmail}`}
                className="inline-flex items-center min-h-[44px] text-foreground hover:text-primary underline underline-offset-4"
              >
                {BRAND.contactEmail}
              </a>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs text-muted-foreground uppercase">
                Coverage
              </span>
              <span className="text-foreground">
                {BRAND.areaServed} (Remote-First)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
