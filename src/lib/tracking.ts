const CONSENT_KEY = "cookie-consent";

type GtagFn = (
  command: "config" | "event" | "js" | "consent",
  targetOrEvent: string | Date,
  params?: Record<string, string | number | boolean | undefined>
) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: GtagFn;
  }
}

export function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(CONSENT_KEY) === "accepted";
  } catch {
    return false;
  }
}

export function updateAnalyticsConsent(granted: boolean): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      analytics_storage: granted ? "granted" : "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean | undefined>
): void {
  if (typeof window === "undefined") return;
  if (!hasAnalyticsConsent()) return;

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}

export function trackContactSubmit(payload: {
  requirement: string;
  scale: string;
}): void {
  trackEvent("contact_submit", {
    event_category: "lead_generation",
    requirement: payload.requirement,
    scale: payload.scale,
  });
}

export function trackFigitTableDemoRequest(source: string): void {
  trackEvent("figit_table_demo_request", {
    event_category: "product_conversion",
    product: "Figit Table",
    source,
  });
}

export function trackServiceCtaClick(serviceName: string, location: string): void {
  trackEvent("service_cta_click", {
    event_category: "engagement",
    service_name: serviceName,
    location,
  });
}

export function trackNewsletterSubscribe(source: string): void {
  trackEvent("newsletter_subscribe", {
    event_category: "engagement",
    source,
  });
}

export async function recordPageView(path: string): Promise<void> {
  if (typeof window === "undefined") return;
  if (!hasAnalyticsConsent()) return;

  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  if (measurementId && typeof window.gtag === "function") {
    window.gtag("event", "page_view", {
      page_path: path,
    });
  }
}

export function initTracking(path: string): () => void {
  void recordPageView(path);
  const handler = () => void recordPageView(path);
  window.addEventListener("consent-granted", handler);
  return () => window.removeEventListener("consent-granted", handler);
}
