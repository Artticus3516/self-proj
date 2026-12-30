import type { ArticleDocument } from "./types";

export const SERVICE_PAGES: readonly ArticleDocument[] = [
  {
    slug: "saas-engineering",
    path: "/services/saas-engineering",
    pillarPath: "/services",
    pillarLabel: "Services",
    category: "SaaS Engineering",
    title: "Multi-Tenant SaaS Engineering Services | Figit",
    description:
      "Production B2B SaaS engineering: PostgreSQL row-level security, RBAC, SSO, real-time APIs, billing metering, and observability built to scale.",
    h1: "Multi-Tenant SaaS Engineering Built for Reliability & Scale",
    primaryKeyword: "multi-tenant SaaS engineering services",
    keywords: [
      "multi-tenant SaaS engineering",
      "B2B SaaS development company",
      "PostgreSQL RLS multi-tenancy",
      "custom SaaS architecture",
      "Figit SaaS engineering",
    ],
    authorId: "marcus-chen",
    datePublished: "2026-12-30",
    dateModified: "2026-12-30",
    readTime: "6 min read",
    introParagraphs: [
      "Shipping a B2B SaaS product that holds up under real customer load requires more than UI screens. Tenant isolation, role-based access control, billing metering, and real-time API reliability have to be designed into the database and service boundaries from day one.",
      "Figit engineers production multi-tenant SaaS platforms using strict TypeScript, PostgreSQL row-level security (RLS), and observable cloud topologies—applying the same engineering discipline we use to run our own commercial product, Figit Table.",
    ],
    diagram: {
      src: "/images/figit-saas-architecture.svg",
      alt: "Figit multi-tenant B2B SaaS architecture showing tenant isolation, API gateway, and real-time data flow",
      width: 960,
      height: 420,
      caption:
        "Reference multi-tenant SaaS topology illustrating tenant-scoped API boundaries, row-level isolation, and observability layers.",
    },
    sections: [
      {
        id: "what-we-build",
        heading: "What Does Our SaaS Engineering Engagement Cover?",
        directAnswer:
          "We design, build, and harden end-to-end B2B SaaS platforms covering tenant data isolation, authentication and RBAC, real-time APIs and webhooks, usage metering, and automated testing.",
        paragraphs: [
          "Every engagement starts with a written technical scope within 48 hours covering schema boundaries, failure domains, and rollout milestones. Your internal team retains full ownership of all repositories, infrastructure templates, and runbooks.",
        ],
        listTitle: "Core deliverables",
        listItems: [
          "PostgreSQL schema design with row-level security (RLS) for strict tenant isolation.",
          "Authentication, SSO integration, and granular role-based access control (RBAC).",
          "Real-time WebSocket/SSE APIs, idempotent webhooks, and background job queues.",
          "Usage metering, plan entitlements, and billing provider integration.",
          "Structured logging, latency monitoring, and automated Playwright/unit test suites.",
        ],
      },
      {
        id: "methodology-and-proof",
        heading: "Engineering Methodology & Availability Targets",
        directAnswer:
          "Our target availability benchmarks (such as 99.99% architectural uptime targets) are engineered through multi-AZ redundancy, zero-downtime migrations, and automated health checks—clearly distinguished from contracted SLAs.",
        paragraphs: [
          "Rather than claiming generic uptime numbers, we document the exact topology that achieves resilience: connection pooling, read/write separation, rate limiting per tenant, and rollback-safe CI/CD pipelines. All critical paths are verified under automated tests before release.",
        ],
      },
    ],
    comparisonTable: {
      caption: "Typical SaaS engagement phases and deliverables",
      headers: ["Phase", "Timeline", "Primary Output", "Verification"],
      rows: [
        ["Discovery & Scope", "Within 48 hours", "Written architecture brief", "Stakeholder sign-off"],
        ["Data & Auth Core", "Weeks 1–2", "Multi-tenant schema, RLS, RBAC", "Unit & isolation tests"],
        ["Core Workflows & APIs", "Weeks 3–5", "Feature modules, webhooks, billing", "End-to-end Playwright checks"],
        ["Hardening & Launch", "Week 6+", "Observability, CI/CD, runbooks", "Load & rollback rehearsal"],
      ],
    },
    faqs: [
      {
        question: "Do we own the source code and cloud infrastructure?",
        answer:
          "Yes. Every repository, database schema, Terraform module, and operational runbook is committed directly to your organization's accounts with zero vendor lock-in.",
      },
      {
        question: "How do you prevent cross-tenant data leaks?",
        answer:
          "We enforce tenant context at both the API authorization boundary and the PostgreSQL row-level security layer, backed by automated isolation tests in CI.",
      },
    ],
    relatedLinks: [
      {
        label: "All Figit Engineering Services",
        href: "/services",
        context: "Return to the complete catalogue of Figit B2B engineering disciplines.",
      },
      {
        label: "Multi-Tenant SaaS Engineering Architecture Guide",
        href: "/blog/multi-tenant-saas-engineering-architecture",
        context: "Read our deep dive into tenant isolation models and RLS patterns.",
      },
      {
        label: "High-Availability IaaS Cloud Architecture",
        href: "/services/iaas-cloud-architecture",
        context: "Pair your SaaS build with resilient multi-region cloud infrastructure.",
      },
      {
        label: "Figit Table QR Ordering System",
        href: "/figit-table",
        context: "See our own live multi-tenant SaaS product in production.",
      },
    ],
    cta: {
      heading: "Scope Your B2B SaaS Build in 48 Hours",
      body: "Share your product goals and technical constraints to receive a written architecture brief from our engineers.",
      buttonLabel: "Request a SaaS Architecture Brief",
      href: "/contact?service=saas-engineering",
      trackingProduct: "service",
    },
  },
  {
    slug: "iaas-cloud-architecture",
    path: "/services/iaas-cloud-architecture",
    pillarPath: "/services",
    pillarLabel: "Services",
    category: "IaaS Cloud",
    title: "IaaS & High-Availability Cloud Architecture Services | Figit",
    description:
      "Resilient multi-region IaaS cloud architecture: Kubernetes, Terraform IaC, zero-downtime CI/CD, auto-scaling, and TLS security hardening.",
    h1: "IaaS & High-Availability Cloud Architecture Services",
    primaryKeyword: "IaaS cloud architecture services",
    keywords: [
      "IaaS cloud architecture",
      "high-availability cloud infrastructure",
      "Terraform IaC engineering",
      "zero-downtime CI/CD",
      "Figit cloud services",
    ],
    authorId: "marcus-chen",
    datePublished: "2026-12-30",
    dateModified: "2026-12-30",
    readTime: "6 min read",
    introParagraphs: [
      "Downtime, unpredictable scaling costs, and manual server changes slow down growing software teams. Resilient cloud infrastructure replaces ad-hoc console clicks with version-controlled Infrastructure-as-Code and automated recovery.",
      "Figit designs and provisions multi-AZ and multi-region IaaS topologies tailored to your workload's latency, compliance, and budget requirements—engineered toward 99.99% target availability.",
    ],
    diagram: {
      src: "/images/figit-saas-architecture.svg",
      alt: "High-availability IaaS cloud topology diagram showing load balancing, multi-AZ compute, and observability",
      width: 960,
      height: 420,
      caption:
        "High-availability infrastructure reference showing redundant compute, automated health checks, and hardened ingress.",
    },
    sections: [
      {
        id: "cloud-capabilities",
        heading: "What Cloud Infrastructure Capabilities Do We Deliver?",
        directAnswer:
          "We deliver reproducible Terraform/IaC modules, Kubernetes or managed container clusters, zero-downtime CI/CD pipelines, auto-scaling policies, and TLS 1.3 security hardening.",
        paragraphs: [
          "Every infrastructure component is documented with clear operational runbooks so your team can scale, rotate secrets, and recover from regional degradation without guesswork.",
        ],
        listTitle: "Core cloud deliverables",
        listItems: [
          "Multi-AZ / multi-region compute and database failover topologies.",
          "Version-controlled Terraform and Infrastructure-as-Code modules.",
          "Zero-downtime deployment pipelines with automated rollback triggers.",
          "Auto-scaling rules tuned to latency and queue depth, not just CPU.",
          "Least-privilege IAM policies, TLS 1.3, and CSP/security header hardening.",
        ],
      },
      {
        id: "availability-methodology",
        heading: "How We Approach Our 99.99% Availability Target",
        directAnswer:
          "99.99% availability is an architectural design target—meaning less than ~52 minutes of unplanned downtime per year—achieved through redundant availability zones, automated health checks, and practiced rollback paths.",
        paragraphs: [
          "We separate architectural targets from contractual SLAs, clearly documenting single points of failure, recovery time objectives (RTO), and recovery point objectives (RPO) during the initial 48-hour scoping phase.",
        ],
      },
    ],
    comparisonTable: {
      caption: "Cloud readiness comparison: ad-hoc vs. Figit-engineered IaaS",
      headers: ["Dimension", "Ad-Hoc Cloud Setup", "Figit-Engineered IaaS"],
      rows: [
        ["Provisioning", "Manual console changes", "Version-controlled Terraform / IaC"],
        ["Deployments", "Risky downtime windows", "Zero-downtime CI/CD with rollback"],
        ["Failure Domain", "Single instance / single AZ", "Multi-AZ redundant topology"],
        ["Security", "Broad IAM permissions", "Least-privilege IAM & TLS 1.3"],
        ["Observability", "Reactive user reports", "Health checks, alerts & latency SLOs"],
      ],
    },
    faqs: [
      {
        question: "Do you work with AWS, GCP, and managed container platforms?",
        answer:
          "Yes. We design provider-appropriate topologies using standard Terraform, Docker, and Kubernetes tooling so your infrastructure remains portable and maintainable.",
      },
      {
        question: "Is 99.99% uptime guaranteed?",
        answer:
          "99.99% is our architectural design target achieved via redundancy and automated recovery. Exact operational SLAs depend on your chosen cloud provider tiers and support model.",
      },
    ],
    relatedLinks: [
      {
        label: "All Figit Engineering Services",
        href: "/services",
        context: "Explore all seven B2B engineering and hospitality disciplines.",
      },
      {
        label: "High-Availability IaaS Cloud Guide",
        href: "/blog/iaas-cloud-infrastructure-high-availability",
        context: "Read our engineering breakdown of resilient multi-AZ topologies.",
      },
      {
        label: "Multi-Tenant SaaS Engineering",
        href: "/services/saas-engineering",
        context: "Learn how we build SaaS platforms that run on resilient IaaS.",
      },
      {
        label: "Business Workflow Automation",
        href: "/services/workflow-automation",
        context: "Automate internal ops, queues, and provisioning pipelines.",
      },
    ],
    cta: {
      heading: "Harden Your Cloud Infrastructure Without Lock-In",
      body: "Request a 48-hour technical scope covering topology, cost efficiency, and failover resilience.",
      buttonLabel: "Scope My Cloud Architecture",
      href: "/contact?service=iaas-cloud-architecture",
      trackingProduct: "service",
    },
  },
  {
    slug: "mvp-development",
    path: "/services/mvp-development",
    pillarPath: "/services",
    pillarLabel: "Services",
    category: "MVP & Product",
    title: "B2B MVP Software Development Services (4–8 Weeks) | Figit",
    description:
      "Launch a commercial-ready B2B MVP in 4 to 8 weeks with clean TypeScript architecture, auth, automated testing, and scalable schemas.",
    h1: "B2B MVP Development Built to Ship Fast—Without Throwaway Code",
    primaryKeyword: "B2B MVP software development services",
    keywords: [
      "B2B MVP development",
      "startup MVP engineering",
      "4 to 8 week MVP build",
      "Next.js MVP development",
      "Figit MVP services",
    ],
    authorId: "marcus-chen",
    datePublished: "2026-12-30",
    dateModified: "2026-12-30",
    readTime: "6 min read",
    introParagraphs: [
      "Early-stage B2B founders face a false choice: hire an expensive agency for a six-month build, or ship a fragile prototype that has to be rewritten after the first ten paying customers.",
      "Figit delivers production-ready B2B MVPs in a disciplined 4-to-8-week cadence—combining clean domain modeling, authentication, automated tests, and deployment pipelines so your product can evolve smoothly into Series A.",
    ],
    diagram: {
      src: "/images/figit-saas-architecture.svg",
      alt: "Clean B2B MVP architecture ready for iterative feature expansion",
      width: 960,
      height: 420,
      caption:
        "Production-grade MVP foundations: clean schema boundaries, auth, and automated verification from sprint one.",
    },
    sections: [
      {
        id: "mvp-cadence",
        heading: "How Our 4-to-8-Week MVP Cadence Works",
        directAnswer:
          "We convert your core problem statement into a written scope within 48 hours, ship vertical slices weekly in TypeScript/Next.js, and verify critical user flows with automated Playwright tests before launch.",
        paragraphs: [
          "By ruthlessly prioritizing the core revenue-generating workflow and skipping premature complexity, founders reach live pilot customers faster without accumulating crippling technical debt.",
        ],
        listTitle: "What ships inside a typical Figit MVP",
        listItems: [
          "48-hour technical scope, data model, and milestone plan.",
          "Core authentication, permissions, and extensible database schema.",
          "Primary customer-facing workflow polished for desktop and mobile.",
          "Automated smoke and end-to-end tests on critical flows.",
          "Production deployment, telemetry, and developer handoff documentation.",
        ],
      },
      {
        id: "scope-methodology",
        heading: "Scoping Methodology & Assumptions",
        directAnswer:
          "The 4-to-8-week delivery range assumes a single focused core workflow, timely weekly founder feedback, and standard third-party integrations (auth, payments, email) rather than custom hardware or regulatory certification.",
        paragraphs: [
          "During the initial 48-hour technical review, we flag any scope risks explicitly and separate Must-Have launch features from Phase 2 enhancements so timelines stay transparent.",
        ],
      },
    ],
    comparisonTable: {
      caption: "Disposable prototype vs. Figit production MVP",
      headers: ["Aspect", "Quick Prototype", "Figit Production MVP"],
      rows: [
        ["Timeline", "1–3 weeks", "4–8 weeks"],
        ["Database & Auth", "Often mocked or hardcoded", "Real schema, auth & permissions"],
        ["Code Quality", "Rewrite required at scale", "Strict TypeScript & clean boundaries"],
        ["Testing", "Manual only", "Automated Playwright & type checks"],
        ["Handoff", "Minimal docs", "Documented repo & runbooks"],
      ],
    },
    faqs: [
      {
        question: "Can we extend the MVP with our own engineers after launch?",
        answer:
          "Yes. We build with standard, widely adopted technologies (Next.js, React, TypeScript, PostgreSQL) and document every module so an internal team can take over seamlessly.",
      },
      {
        question: "What if our scope needs to change mid-sprint?",
        answer:
          "Weekly vertical-slice reviews let you reprioritize upcoming sprint items openly while keeping launch dates and trade-offs transparent.",
      },
    ],
    relatedLinks: [
      {
        label: "All Figit Engineering Services",
        href: "/services",
        context: "Compare all seven engineering services offered by Figit.",
      },
      {
        label: "MVP Development for B2B Startups Guide",
        href: "/blog/mvp-development-for-b2b-startups",
        context: "Read our complete guide to scoping and shipping B2B MVPs.",
      },
      {
        label: "Multi-Tenant SaaS Engineering",
        href: "/services/saas-engineering",
        context: "Scale your MVP into a full multi-tenant SaaS platform.",
      },
      {
        label: "Custom Web Development & UI",
        href: "/services/custom-web-development",
        context: "Build high-converting landing pages and interactive web apps.",
      },
    ],
    cta: {
      heading: "Turn Your B2B Idea Into a Live MVP",
      body: "Send your product brief and get a written technical scope and milestone estimate within 48 hours.",
      buttonLabel: "Start My MVP Scope",
      href: "/contact?service=mvp-development",
      trackingProduct: "service",
    },
  },
  {
    slug: "workflow-automation",
    path: "/services/workflow-automation",
    pillarPath: "/services",
    pillarLabel: "Services",
    category: "Automation",
    title: "Business Workflow Automation Services | Figit",
    description:
      "Replace fragile spreadsheets and manual copy-paste ops with idempotent webhook pipelines, CRM/billing sync, and observable automation.",
    h1: "Business Workflow Automation Engineered for Reliability",
    primaryKeyword: "business workflow automation services",
    keywords: [
      "business workflow automation",
      "idempotent webhook pipelines",
      "CRM billing automation",
      "custom internal operations portal",
      "Figit automation services",
    ],
    authorId: "marcus-chen",
    datePublished: "2026-12-30",
    dateModified: "2026-12-30",
    readTime: "6 min read",
    introParagraphs: [
      "Growing B2B teams lose hours every week copying data between CRMs, billing tools, inventory sheets, and support queues. Fragile no-code scripts break silently the moment an API changes or a webhook fires twice.",
      "Figit replaces manual busywork and brittle glue code with idempotent, observable automation pipelines and clean internal operations portals.",
    ],
    diagram: {
      src: "/images/figit-saas-architecture.svg",
      alt: "Observable workflow automation pipeline connecting webhooks, queues, and internal tools",
      width: 960,
      height: 420,
      caption:
        "Idempotent event processing with retries, dead-letter alerting, and audit trails across business systems.",
    },
    sections: [
      {
        id: "automation-deliverables",
        heading: "What Operational Workflows Do We Automate?",
        directAnswer:
          "We automate CRM-to-billing synchronization, customer onboarding and provisioning, webhook and queue processing, alert routing, and custom internal operations dashboards.",
        paragraphs: [
          "Every automated step is designed to be idempotent—meaning duplicate events never create double invoices, duplicate tickets, or corrupted records—and includes clear failure alerts so nothing fails silently.",
        ],
        listTitle: "Core automation capabilities",
        listItems: [
          "Idempotent webhook ingestion and retry-safe background queues.",
          "Two-way CRM, ERP, billing, and support-desk synchronization.",
          "Automated tenant onboarding, account provisioning, and email triggers.",
          "Dead-letter queues, failure notifications, and full audit trails.",
          "Custom internal portals tailored to operations and fulfillment teams.",
        ],
      },
      {
        id: "reliability-methodology",
        heading: "Methodology: Why Engineering Beats Fragile Glue Scripts",
        directAnswer:
          "We audit every manual handoff and failure mode before writing code—adding idempotency keys, exponential backoff retries, schema validation, and dead-letter alerting so automation remains trustworthy at scale.",
        paragraphs: [
          "Before claiming time saved, we establish a baseline of manual steps and error rates during discovery so your team can measure real operational lift after rollout.",
        ],
      },
    ],
    comparisonTable: {
      caption: "Fragile scripts vs. Figit-engineered workflow automation",
      headers: ["Capability", "Fragile No-Code Glue", "Figit-Engineered Pipeline"],
      rows: [
        ["Duplicate Webhooks", "Causes duplicate records", "Idempotency keys prevent duplicates"],
        ["API Outages", "Drops events silently", "Retry queues & dead-letter alerts"],
        ["Validation", "Minimal error checking", "Strict schema validation at ingress"],
        ["Auditability", "Opaque run history", "Structured logs & traceable events"],
        ["Ownership", "Scattered account logic", "Version-controlled repository"],
      ],
    },
    faqs: [
      {
        question: "Can you integrate with our existing CRM and billing stack?",
        answer:
          "Yes. We connect with standard REST/GraphQL APIs and webhook providers across CRMs, billing tools, ERPs, messaging platforms, and custom databases.",
      },
      {
        question: "What happens if a third-party API goes down temporarily?",
        answer:
          "Failed jobs stay in a retry queue with exponential backoff and trigger dead-letter alerts if retries exhaust—preventing silent data loss.",
      },
    ],
    relatedLinks: [
      {
        label: "All Figit Engineering Services",
        href: "/services",
        context: "Explore all seven Figit B2B engineering services.",
      },
      {
        label: "Business Workflow Automation Guide",
        href: "/blog/business-workflow-automation-guide",
        context: "Read our playbook on idempotent queues and retry patterns.",
      },
      {
        label: "IaaS Cloud Architecture",
        href: "/services/iaas-cloud-architecture",
        context: "Host automation workers on resilient, observable infrastructure.",
      },
      {
        label: "Figit Table QR Ordering System",
        href: "/figit-table",
        context: "See real-time order routing automation in hospitality.",
      },
    ],
    cta: {
      heading: "Eliminate Manual Handoffs & Silent Failures",
      body: "Share your current operational bottlenecks and receive a written automation plan within 48 hours.",
      buttonLabel: "Request an Automation Plan",
      href: "/contact?service=workflow-automation",
      trackingProduct: "service",
    },
  },
  {
    slug: "custom-web-development",
    path: "/services/custom-web-development",
    pillarPath: "/services",
    pillarLabel: "Services",
    category: "SaaS Engineering",
    title: "Custom Web Development & Interactive UI Services | Figit",
    description:
      "Fast, accessible Next.js App Router web platforms and interactive UI tuned for Core Web Vitals, security headers, and conversion.",
    h1: "Custom Web Development & High-Performance Interactive UI",
    primaryKeyword: "custom web development services",
    keywords: [
      "custom web development",
      "Next.js App Router agency",
      "Core Web Vitals optimization",
      "interactive WebGL UI",
      "Figit web development",
    ],
    authorId: "marcus-chen",
    datePublished: "2026-12-30",
    dateModified: "2026-12-30",
    readTime: "6 min read",
    introParagraphs: [
      "Your marketing site and web application are often the first technical proof point buyers experience. Slow loads, layout shifts, and inaccessible controls quietly erode conversion and search rankings.",
      "Figit builds custom Next.js App Router web platforms with accessible component systems, GPU-offloaded interactive accents, strict security headers, and disciplined Core Web Vitals budgets.",
    ],
    diagram: {
      src: "/images/figit-saas-architecture.svg",
      alt: "Modern Next.js web application architecture with edge caching, SSR/SSG, and security headers",
      width: 960,
      height: 420,
      caption:
        "Fast, secure web delivery combining static/server rendering, CSP hardening, and Core Web Vitals discipline.",
    },
    sections: [
      {
        id: "web-deliverables",
        heading: "What Do We Build With Custom Web Development?",
        directAnswer:
          "We engineer marketing sites, B2B web apps, customer portals, and accessible design systems using Next.js App Router, React, TypeScript, and Tailwind CSS.",
        paragraphs: [
          "Visual polish never comes at the expense of runtime speed. Heavy interactive visuals—like WebGL shaders—are deferred cleanly after initial paint and run on the GPU so main-thread interactivity stays crisp on both mobile and desktop.",
        ],
        listTitle: "Core web engineering deliverables",
        listItems: [
          "Next.js App Router with SSR/SSG and edge-cached delivery.",
          "Accessible, responsive UI systems aligned with WCAG 2.2 AA practices.",
          "GPU-offloaded interactive visuals and subtle motion accents.",
          "Core Web Vitals budgets (targeting fast LCP, low CLS, and low TBT).",
          "Hardened HTTP security headers, Content Security Policy (CSP), and TLS.",
        ],
      },
      {
        id: "performance-methodology",
        heading: "Performance & Accessibility Methodology",
        directAnswer:
          "We verify every web build with automated TypeScript checks, ESLint, and Playwright audits covering mobile responsiveness, tap-target sizing, navigation errors, and Core Web Vitals before launch.",
        paragraphs: [
          "Performance targets are backed by measurable browser metrics—FCP, LCP, CLS, TBT, and bundle size—rather than subjective impressions.",
        ],
      },
    ],
    comparisonTable: {
      caption: "Template website vs. Figit custom web engineering",
      headers: ["Metric / Capability", "Bloated Page Builder", "Figit Custom Next.js"],
      rows: [
        ["Performance", "Heavy plugins & slow hydration", "Tuned bundles & GPU-offloaded FX"],
        ["Accessibility", "Inconsistent markup", "Semantic HTML & WCAG-minded UI"],
        ["Security", "Frequent plugin patches", "Strict CSP & security headers"],
        ["SEO Readiness", "Bolted-on plugins", "Native metadata, JSON-LD & sitemap"],
        ["Maintainability", "Hard to customize", "Clean TypeScript & modular code"],
      ],
    },
    faqs: [
      {
        question: "Can you optimize an existing slow Next.js or React site?",
        answer:
          "Yes. We audit rendering bottlenecks, main-thread blocking time, image/font delivery, and bundle weight, then apply targeted fixes like GPU shader offloading and code splitting.",
      },
      {
        question: "Do you include technical SEO foundations in web builds?",
        answer:
          "Every build ships with semantic headings, canonical URLs, OpenGraph cards, dynamic sitemaps, robots.txt, and structured JSON-LD.",
      },
    ],
    relatedLinks: [
      {
        label: "All Figit Engineering Services",
        href: "/services",
        context: "Browse all seven B2B engineering disciplines.",
      },
      {
        label: "Technical SEO, GEO & AEO Engineering",
        href: "/services/technical-seo-geo-aeo",
        context: "Pair your custom web platform with search and AI-engine visibility.",
      },
      {
        label: "B2B MVP Software Development",
        href: "/services/mvp-development",
        context: "Launch a full product MVP in 4 to 8 weeks.",
      },
      {
        label: "Figit Table QR Ordering System",
        href: "/figit-table",
        context: "See our fast browser-based mobile web UX in action.",
      },
    ],
    cta: {
      heading: "Build a Faster, Cleaner Web Platform",
      body: "Get a written technical review and build scope for your website or web application within 48 hours.",
      buttonLabel: "Scope My Web Project",
      href: "/contact?service=custom-web-development",
      trackingProduct: "service",
    },
  },
  {
    slug: "technical-seo-geo-aeo",
    path: "/services/technical-seo-geo-aeo",
    pillarPath: "/services",
    pillarLabel: "Services",
    category: "SEO & GEO",
    title: "Technical SEO, GEO & AEO Engineering Services | Figit",
    description:
      "Engineer search and AI-answer visibility directly into your codebase: semantic HTML, schema.org JSON-LD, sitemaps, llms.txt, and topic clusters.",
    h1: "Technical SEO, GEO & AEO Engineering for B2B Software",
    primaryKeyword: "technical SEO GEO AEO services",
    keywords: [
      "technical SEO services B2B",
      "GEO generative engine optimization",
      "AEO answer engine optimization",
      "schema.org JSON-LD implementation",
      "llms.txt setup",
    ],
    authorId: "marcus-chen",
    datePublished: "2026-12-30",
    dateModified: "2026-12-30",
    readTime: "6 min read",
    introParagraphs: [
      "Modern buyers discover software across both traditional search engines and AI answer engines. Bolting keywords onto a slow, poorly structured site with broken canonicals or missing structured data leaves visibility on the table.",
      "Figit engineers technical SEO, Generative Engine Optimization (GEO), and Answer Engine Optimization (AEO) directly into your Next.js or web codebase—backed by automated verification tests.",
    ],
    diagram: {
      src: "/images/figit-saas-architecture.svg",
      alt: "Technical SEO, GEO, and AEO architecture connecting semantic HTML, JSON-LD graphs, sitemaps, and topic clusters",
      width: 960,
      height: 420,
      caption:
        "Code-level search architecture linking crawlable routes, structured schema graphs, and answer-ready content clusters.",
    },
    sections: [
      {
        id: "seo-geo-deliverables",
        heading: "What Does Technical SEO, GEO & AEO Engineering Include?",
        directAnswer:
          "We implement canonical and sitemap architecture, validated schema.org JSON-LD graphs, semantic HTML hierarchies, llms.txt readiness, internal-link topic clusters, and consent-aware analytics attribution.",
        paragraphs: [
          "Every route is designed so both search crawlers and language models can parse entities, product facts, FAQs, and comparison tables without fighting client-side rendering gaps.",
        ],
        listTitle: "Core SEO, GEO & AEO deliverables",
        listItems: [
          "Crawlability audit, canonical consistency, robots.txt, and dynamic sitemap.xml.",
          "Validated Organization, WebSite, Product, Service, Article, and FAQPage JSON-LD.",
          "OpenGraph and Twitter Card metadata across all static and dynamic routes.",
          "Topic-cluster architecture with deliberate hub-and-spoke internal linking.",
          "llms.txt / llms-full.txt manifests and Consent Mode v2 analytics setup.",
        ],
      },
      {
        id: "verification-methodology",
        heading: "Verification Methodology",
        directAnswer:
          "Rather than relying on manual spot checks, we codify SEO hygiene into automated Playwright tests checking status codes, canonical tags, internal-link counts (≥ 2 incoming links per route), and mobile rendering.",
        paragraphs: [
          "We avoid promising arbitrary #1 ranking timelines. Instead, we deliver verifiable technical foundations, clean entity signals, and structured comparison content designed to compound organic discovery over time.",
        ],
      },
    ],
    comparisonTable: {
      caption: "Checklist SEO vs. Figit code-level SEO/GEO/AEO engineering",
      headers: ["Layer", "Checklist / Plugin SEO", "Figit Engineered SEO/GEO/AEO"],
      rows: [
        ["Structured Data", "Generic default tags", "Typed JSON-LD graphs per route"],
        ["Internal Linking", "Ad-hoc manual links", "Hub-and-spoke clusters + link audits"],
        ["AI Readiness", "Not addressed", "Direct answers + llms.txt manifests"],
        ["Analytics", "Broken or consent-blind", "GTM + Consent Mode v2 setup"],
        ["Regression Safety", "Manual checks", "Automated Playwright SEO suite"],
      ],
    },
    faqs: [
      {
        question: "What is the difference between SEO, GEO, and AEO?",
        answer:
          "SEO focuses on ranking in traditional search engines, AEO structures direct answers and FAQs for answer engines/featured snippets, and GEO prepares clean entity facts and manifests (like llms.txt) for generative AI systems.",
      },
      {
        question: "Can you audit and fix our existing Next.js site's technical SEO?",
        answer:
          "Yes. We audit redirects, canonicals, structured data, Core Web Vitals, internal linking, and consent-compliant analytics, then ship the fixes directly in code.",
      },
    ],
    relatedLinks: [
      {
        label: "All Figit Engineering Services",
        href: "/services",
        context: "View the full Figit B2B engineering catalogue.",
      },
      {
        label: "Technical SEO, GEO & AEO Guide",
        href: "/blog/technical-seo-geo-aeo-b2b-saas",
        context: "Read our complete guide to search and AI-engine optimization for B2B SaaS.",
      },
      {
        label: "Custom Web Development & UI",
        href: "/services/custom-web-development",
        context: "Build fast, accessible Next.js platforms engineered for search.",
      },
      {
        label: "Restaurant QR Ordering Software Comparison",
        href: "/figit-table/restaurant-qr-ordering-software-comparison",
        context: "See an example of our structured comparison-page SEO pattern.",
      },
    ],
    cta: {
      heading: "Engineer Search & AI Visibility Into Your Codebase",
      body: "Request a technical SEO, GEO, and AEO audit and receive a prioritized implementation plan within 48 hours.",
      buttonLabel: "Request a Technical SEO Audit",
      href: "/contact?service=technical-seo-geo-aeo",
      trackingProduct: "service",
    },
  },
];
