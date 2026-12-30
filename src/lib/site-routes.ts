export type RouteCategory =
  | "core"
  | "pillar"
  | "figit-table-cluster"
  | "blog-cluster"
  | "legal";

export interface SiteRouteEntry {
  path: string;
  label: string;
  category: RouteCategory;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
  lastModified: string;
}

export const SITE_ROUTES: readonly SiteRouteEntry[] = [
  {
    path: "/",
    label: "Home",
    category: "core",
    priority: 1.0,
    changeFrequency: "weekly",
    lastModified: "2026-12-18",
  },
  {
    path: "/figit-table",
    label: "Figit Table",
    category: "pillar",
    priority: 0.95,
    changeFrequency: "weekly",
    lastModified: "2026-12-18",
  },
  {
    path: "/figit-table/menuless-ordering-for-cafes",
    label: "Menuless Ordering for Cafes",
    category: "figit-table-cluster",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-12-18",
  },
  {
    path: "/figit-table/qr-ordering-roi-and-pos-workflow",
    label: "QR Ordering ROI & POS Workflow",
    category: "figit-table-cluster",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-12-18",
  },
  {
    path: "/figit-table/secure-qr-table-ordering-architecture",
    label: "Secure QR Table Ordering Architecture",
    category: "figit-table-cluster",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-12-18",
  },
  {
    path: "/figit-table/restaurant-qr-ordering-software-comparison",
    label: "Restaurant QR Ordering Software Comparison",
    category: "figit-table-cluster",
    priority: 0.9,
    changeFrequency: "monthly",
    lastModified: "2026-12-30",
  },
  {
    path: "/services",
    label: "Services",
    category: "pillar",
    priority: 0.9,
    changeFrequency: "weekly",
    lastModified: "2026-12-30",
  },
  {
    path: "/services/saas-engineering",
    label: "Multi-Tenant SaaS Engineering",
    category: "pillar",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-12-30",
  },
  {
    path: "/services/iaas-cloud-architecture",
    label: "IaaS & Cloud Architecture",
    category: "pillar",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-12-30",
  },
  {
    path: "/services/mvp-development",
    label: "B2B MVP Development",
    category: "pillar",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-12-30",
  },
  {
    path: "/services/workflow-automation",
    label: "Business Workflow Automation",
    category: "pillar",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-12-30",
  },
  {
    path: "/services/custom-web-development",
    label: "Custom Web Development",
    category: "pillar",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-12-30",
  },
  {
    path: "/services/technical-seo-geo-aeo",
    label: "Technical SEO, GEO & AEO",
    category: "pillar",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-12-30",
  },
  {
    path: "/about",
    label: "About",
    category: "core",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-12-18",
  },
  {
    path: "/contact",
    label: "Contact",
    category: "core",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-12-18",
  },
  {
    path: "/blog",
    label: "Engineering Blog",
    category: "pillar",
    priority: 0.8,
    changeFrequency: "weekly",
    lastModified: "2026-12-18",
  },
  {
    path: "/blog/qr-code-ordering-system-for-restaurants-guide",
    label: "QR Code Ordering System for Restaurants Guide",
    category: "blog-cluster",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-12-18",
  },
  {
    path: "/blog/multi-tenant-saas-engineering-architecture",
    label: "Multi-Tenant SaaS Engineering Architecture",
    category: "blog-cluster",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-12-18",
  },
  {
    path: "/blog/mvp-development-for-b2b-startups",
    label: "MVP Development for B2B Startups",
    category: "blog-cluster",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-12-18",
  },
  {
    path: "/blog/iaas-cloud-infrastructure-high-availability",
    label: "High-Availability IaaS Cloud Infrastructure",
    category: "blog-cluster",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-12-18",
  },
  {
    path: "/blog/business-workflow-automation-guide",
    label: "Business Workflow Automation Guide",
    category: "blog-cluster",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-12-18",
  },
  {
    path: "/blog/technical-seo-geo-aeo-b2b-saas",
    label: "Technical SEO, GEO & AEO for B2B SaaS",
    category: "blog-cluster",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-12-18",
  },
  {
    path: "/privacy",
    label: "Privacy Policy",
    category: "legal",
    priority: 0.3,
    changeFrequency: "yearly",
    lastModified: "2026-12-18",
  },
  {
    path: "/cookies",
    label: "Cookie Policy",
    category: "legal",
    priority: 0.3,
    changeFrequency: "yearly",
    lastModified: "2026-12-18",
  },
  {
    path: "/terms",
    label: "Terms of Service",
    category: "legal",
    priority: 0.3,
    changeFrequency: "yearly",
    lastModified: "2026-12-18",
  },
] as const;

export const FIGIT_TABLE_SLUGS = [
  "menuless-ordering-for-cafes",
  "qr-ordering-roi-and-pos-workflow",
  "secure-qr-table-ordering-architecture",
  "restaurant-qr-ordering-software-comparison",
] as const;

export const SERVICE_SLUGS = [
  "saas-engineering",
  "iaas-cloud-architecture",
  "mvp-development",
  "workflow-automation",
  "custom-web-development",
  "technical-seo-geo-aeo",
] as const;

export const BLOG_SLUGS = [
  "qr-code-ordering-system-for-restaurants-guide",
  "multi-tenant-saas-engineering-architecture",
  "mvp-development-for-b2b-startups",
  "iaas-cloud-infrastructure-high-availability",
  "business-workflow-automation-guide",
  "technical-seo-geo-aeo-b2b-saas",
] as const;
