"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Switch from "./Switch";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col items-center">
        {/* Glassmorphic navigation bar (immediate first paint, zero layout shift) */}
        <div
          className="mt-3 flex w-full h-[54px] items-center justify-between px-4 sm:px-5 rounded-[14px] overflow-hidden bg-card/85 border border-border backdrop-blur-xl shadow-[inset_0_0_0_1px_rgba(128,128,128,0.08),0_10px_40px_rgba(0,0,0,0.12)] text-foreground"
        >
          <div className="flex w-full items-center justify-between">
            {/* Brand */}
            <div>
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
            </div>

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
                  <div key={link.href}>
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
                  </div>
                );
              })}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <Switch />
              <Link
                href="/contact"
                className="inline-flex items-center justify-center min-h-[44px] px-4 py-1.5 rounded-lg bg-primary hover:bg-primary-hover text-sm font-semibold text-primary-foreground transition-colors shadow-sm whitespace-nowrap"
              >
                Start a Project
              </Link>
            </div>

            {/* Mobile controls */}
            <div className="md:hidden flex items-center gap-2">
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
            </div>
          </div>
        </div>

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
