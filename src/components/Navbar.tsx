"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useAnimationControls,
  useReducedMotion,
} from "framer-motion";
import Switch from "./Switch";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// Stage 1 & 2: Center-out morphing dot -> glassmorphic bar animation
const barVariants = {
  initial: {
    y: -48,
    x: 0,
    width: "12px",
    height: "12px",
    opacity: 0,
    scale: 0,
    borderRadius: "100px",
  },
  dot: {
    y: 18,
    x: 0,
    width: "12px",
    height: "12px",
    opacity: 1,
    scale: 1,
    borderRadius: "100px",
    boxShadow: "0 0 20px rgba(99,102,241,0.55), 0 0 40px rgba(99,102,241,0.2)",
    transition: {
      y: { type: "spring" as const, stiffness: 180, damping: 16 },
      opacity: { duration: 0.14 },
      scale: { duration: 0.18 },
    },
  },
  bar: {
    y: 0,
    x: 0,
    width: "100%",
    height: "54px",
    opacity: 1,
    scale: 1,
    borderRadius: "14px",
    boxShadow:
      "inset 0 0 0 1px rgba(128,128,128,0.08), 0 10px 40px rgba(0,0,0,0.12)",
    transition: {
      width: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const },
      height: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const, delay: 0.04 },
      y: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const },
    },
  },
};

// Stage 3: Content items stagger up smoothly
const contentContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.05 },
  },
};

const contentItemVariants = {
  hidden: { opacity: 0, y: 6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: "easeOut" as const },
  },
};

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const barControls = useAnimationControls();
  const contentControls = useAnimationControls();

  useEffect(() => {
    let active = true;

    async function runIntroSequence() {
      if (prefersReducedMotion) {
        barControls.set("bar");
        contentControls.set("visible");
        return;
      }

      if (!active) return;
      // Stage 1 — dot drops from top with spring
      await barControls.start("dot");
      if (!active) return;
      // Brief beat so the dot lands cleanly
      await new Promise<void>((r) => setTimeout(r, 80));
      if (!active) return;
      // Stage 2 — horizontal wipe to full bar
      await barControls.start("bar");
      if (!active) return;
      // Stage 3 — links and CTA stagger up
      void contentControls.start("visible");
    }

    void runIntroSequence();

    return () => {
      active = false;
    };
  }, [barControls, contentControls, prefersReducedMotion]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col items-center">
        {/* Morphing container: dot -> glassmorphic bar */}
        <motion.div
          className="mt-3 flex items-center justify-between px-4 sm:px-5 overflow-hidden bg-card/85 border border-border backdrop-blur-xl shadow-lg text-foreground"
          variants={barVariants}
          initial={prefersReducedMotion ? "bar" : "initial"}
          animate={barControls}
          style={{ originX: 0.5 }}
        >
          {/* Inner content fades/staggers up */}
          <motion.div
            className="flex w-full items-center justify-between"
            variants={contentContainerVariants}
            initial={prefersReducedMotion ? "visible" : "hidden"}
            animate={contentControls}
          >
            {/* Brand */}
            <motion.div variants={contentItemVariants}>
              <Link
                href="/"
                className="flex items-center gap-2.5 group min-h-[44px] pr-2 whitespace-nowrap"
                aria-label="FIGIT Home"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 40 40"
                  fill="none"
                  aria-hidden="true"
                  className="text-foreground shrink-0"
                >
                  <path
                    d="M20 2L38 20L20 38L2 20L20 2Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M20 10L30 20L20 30L10 20L20 10Z"
                    fill="currentColor"
                    fillOpacity="0.15"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-sm font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
                  FIGIT
                </span>
              </Link>
            </motion.div>

            {/* Desktop nav links */}
            <nav
              className="hidden md:flex items-center gap-1"
              aria-label="Primary"
            >
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname === link.href ||
                      pathname.startsWith(`${link.href}/`);
                return (
                  <motion.div key={link.href} variants={contentItemVariants}>
                    <Link
                      href={link.href}
                      className={`relative inline-flex items-center px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                        isActive
                          ? "text-foreground font-semibold"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-lg bg-muted"
                          transition={{
                            type: "spring",
                            bounce: 0.2,
                            duration: 0.4,
                          }}
                        />
                      )}
                      <span className="relative">{link.label}</span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Desktop CTA */}
            <motion.div
              variants={contentItemVariants}
              className="hidden md:flex items-center gap-3"
            >
              <Switch />
              <Link
                href="/contact"
                className="inline-flex items-center justify-center min-h-[44px] px-4 py-1.5 rounded-lg bg-primary hover:bg-primary-hover text-sm font-semibold text-primary-foreground transition-colors shadow-sm whitespace-nowrap"
              >
                Start a Project
              </Link>
            </motion.div>

            {/* Mobile controls */}
            <motion.div
              variants={contentItemVariants}
              className="md:hidden flex items-center gap-2"
            >
              <Switch />
              <button
                type="button"
                className="flex flex-col items-center justify-center gap-1.5 min-w-[44px] min-h-[44px] p-2 rounded-lg hover:bg-muted transition-colors cursor-pointer"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((v) => !v)}
              >
                <span
                  className={`block w-5 h-0.5 bg-foreground transition-transform duration-200 origin-center ${
                    open ? "rotate-45 translate-y-[8px]" : ""
                  }`}
                />
                <span
                  className={`block w-5 h-0.5 bg-foreground transition-opacity duration-200 ${
                    open ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`block w-5 h-0.5 bg-foreground transition-transform duration-200 origin-center ${
                    open ? "-rotate-45 -translate-y-[8px]" : ""
                  }`}
                />
              </button>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-2 w-full rounded-2xl border border-border bg-popover/95 backdrop-blur-xl p-3 space-y-1 shadow-lg text-popover-foreground md:hidden"
              aria-label="Mobile navigation"
            >
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname === link.href ||
                      pathname.startsWith(`${link.href}/`);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center min-h-[44px] rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-muted text-foreground font-semibold"
                        : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-2 border-t border-border">
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center min-h-[44px] rounded-xl px-4 py-2.5 text-sm font-semibold text-primary-foreground bg-primary hover:bg-primary-hover text-center transition-colors shadow-sm"
                >
                  Start a Project
                </Link>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
