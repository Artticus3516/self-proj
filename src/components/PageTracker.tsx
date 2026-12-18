"use client";

import { useEffect } from "react";
import { initTracking } from "@/lib/tracking";

export function PageTracker({ path }: { path: string }) {
  useEffect(() => initTracking(path), [path]);
  return null;
}
