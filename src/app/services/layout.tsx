import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site-config";
import {
  buildBreadcrumbJsonLd,
  buildServicesJsonLd,
  buildWebPageJsonLd,
  serializeJsonLd,
} from "@/lib/schema";

const DESCRIPTION =
  "Partner with Figit for IaaS cloud, multi-tenant SaaS engineering, custom web apps, MVP builds, automation, and technical SEO. Request a tech brief today.";

export const metadata: Metadata = buildPageMetadata({
  title: "B2B Tech Services: SaaS, IaaS, Automation & SEO | Figit",
  description: DESCRIPTION,
  path: "/services",
  keywords: [
    "B2B SaaS engineering services",
    "IaaS cloud infrastructure",
    "custom web development",
    "workflow automation services",
    "B2B MVP development",
    "technical SEO and GEO",
  ],
});

const SERVICES_SCHEMA_DATA = [
  {
    name: "Infrastructure as a Service (IaaS) & Cloud Architecture",
    serviceType: "Cloud Infrastructure",
    description:
      "Multi-region cloud topologies, Kubernetes containerization, CI/CD pipelines, load balancing, and 99.99% uptime SLA engineering.",
  },
  {
    name: "Multi-Tenant SaaS Engineering",
    serviceType: "SaaS Development",
    description:
      "Full-lifecycle B2B SaaS platforms with tenant-isolated PostgreSQL schemas, role-based access control, billing hooks, and real-time APIs.",
  },
  {
    name: "Custom Web Development & Interactive UI",
    serviceType: "Web Application Engineering",
    description:
      "Next.js App Router platforms, accessible design systems, WebGL interactive interfaces, and Core Web Vitals optimization.",
  },
  {
    name: "Business Workflow Automation",
    serviceType: "Workflow Automation",
    description:
      "Event-driven operational pipelines linking CRM, ERP, billing, and customer order flows to eliminate manual handoffs.",
  },
  {
    name: "B2B MVP Software Development",
    serviceType: "MVP Engineering",
    description:
      "Production-grade initial B2B software releases delivered in 4 to 8 weeks on maintainable cloud architectures.",
  },
  {
    name: "Technical SEO, GEO & AEO Engineering",
    serviceType: "Search & AI Visibility Engineering",
    description:
      "Semantic HTML, schema.org JSON-LD, Core Web Vitals optimization, llms.txt indexing, and answer-engine content architecture.",
  },
  {
    name: "Figit Table — QR Code Ordering System for Restaurants & Cafes",
    serviceType: "Hospitality Ordering Software Service",
    description:
      "Turnkey contactless QR code and menuless table ordering service displaying customer orders directly on kitchen and counter displays. Free live demo available.",
  },
];

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);
  const webPageJsonLd = buildWebPageJsonLd({
    name: "B2B Tech Services: SaaS, IaaS, Automation & SEO | Figit",
    path: "/services",
    description: DESCRIPTION,
  });
  const servicesJsonLd = buildServicesJsonLd(SERVICES_SCHEMA_DATA);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd),
        }}
      /><script async src="https://www.googletagmanager.com/gtm.js?id=GTM-W74C8TN8"></script>
      <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
      </script>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(webPageJsonLd),
        }}
      />
      {servicesJsonLd.map((schema) => (
        <script
          key={schema.name}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(schema),
          }}
        />
      ))}
      {children}
    </>
  );
}
