"use client";

import Link from "next/link";
import {
  trackFigitTableDemoRequest,
  trackServiceCtaClick,
} from "@/lib/tracking";

interface TrackableCtaLinkProps {
  href: string;
  label: string;
  trackingProduct?: "figit-table" | "service";
  serviceName?: string;
  location: string;
  className?: string;
}

export function TrackableCtaLink({
  href,
  label,
  trackingProduct = "service",
  serviceName = "B2B Engineering",
  location,
  className,
}: TrackableCtaLinkProps) {
  const handleClick = () => {
    if (trackingProduct === "figit-table") {
      trackFigitTableDemoRequest(location);
    } else {
      trackServiceCtaClick(serviceName, location);
    }
  };

  return (
    <Link href={href} onClick={handleClick} className={className}>
      {label}
    </Link>
  );
}
