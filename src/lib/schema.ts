import { BRAND, SITE_URL } from "./site-config";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface ArticleSchemaInput {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  authorName: string;
  authorRole: string;
  type?: "Article" | "BlogPosting";
  imagePath?: string;
}

export interface ServiceSchemaInput {
  name: string;
  serviceType: string;
  description: string;
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: BRAND.name,
    legalName: BRAND.legalName,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}${BRAND.faviconPath}`,
    },
    foundingDate: String(BRAND.foundingYear),
    slogan: BRAND.motto,
    description:
      "Figit is a global remote-first B2B technology company founded in 2026 specializing in IaaS cloud systems, multi-tenant SaaS engineering, custom web development, workflow automation, MVP building, technical SEO, and Figit Table QR code ordering.",
    areaServed: BRAND.areaServed,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: BRAND.contactEmail,
      url: `${SITE_URL}/contact`,
      availableLanguage: ["English"],
    },
    ...(BRAND.socialLinks.length > 0 ? { sameAs: BRAND.socialLinks } : {}),
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: BRAND.siteName,
    alternateName: [BRAND.name, "figit.co.in"],
    url: SITE_URL,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/blog?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildFigitTableProductJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["SoftwareApplication", "Product"],
    name: "Figit Table",
    sku: "FIGIT-TABLE-QR",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, iOS, Android",
    image: `${SITE_URL}${BRAND.ogImagePath}`,
    url: `${SITE_URL}/figit-table`,
    brand: {
      "@type": "Brand",
      name: BRAND.name,
    },
    description:
      "Figit Table is a secure QR code ordering system for restaurants and cafes that routes table-scanned customer orders directly to kitchen and counter displays without app downloads.",
    featureList: [
      "Table-specific QR ordering",
      "Menuless instant web menu",
      "Direct kitchen and counter order display",
      "Signed tamper-resistant table sessions",
      "Zero app download required",
    ],
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description:
        "Free live demo and onboarding consultation. Custom venue pricing provided after scoping.",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/contact?product=figit-table`,
    },
  };
}

export function buildServicesJsonLd(services: ServiceSchemaInput[]) {
  return services.map((service) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    serviceType: service.serviceType,
    name: service.name,
    description: service.description,
    areaServed: BRAND.areaServed,
  }));
}

export function buildContactPageJsonLd(description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Figit",
    url: `${SITE_URL}/contact`,
    description,
    mainEntity: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function buildWebPageJsonLd({
  name,
  path,
  description,
}: {
  name: string;
  path: string;
  description: string;
}) {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    name,
    url,
    description,
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    about: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function buildBlogCollectionJsonLd(description: string) {
  return {
    "@context": "https://schema.org",
    "@type": ["Blog", "CollectionPage"],
    "@id": `${SITE_URL}/blog#blog`,
    url: `${SITE_URL}/blog`,
    name: "Figit Engineering Blog",
    description,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function buildArticleJsonLd({
  title,
  description,
  path,
  datePublished,
  dateModified,
  authorName,
  authorRole,
  type = "Article",
  imagePath = BRAND.ogImagePath,
}: ArticleSchemaInput) {
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": type,
    headline: title,
    description,
    datePublished,
    dateModified: dateModified || datePublished,
    image: [`${SITE_URL}${imagePath}`],
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: {
      "@type": "Person",
      name: authorName,
      jobTitle: authorRole,
      worksFor: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}
