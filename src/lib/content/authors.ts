export interface AuthorProfile {
  id: "elena-vance" | "marcus-chen" | "priya-nair";
  name: string;
  role: string;
  credentials: string;
  bio: string;
}

export const AUTHORS: Record<AuthorProfile["id"], AuthorProfile> = {
  "elena-vance": {
    id: "elena-vance",
    name: "Elena Vance",
    role: "Principal Cloud & SaaS Architect",
    credentials:
      "12+ years designing multi-tenant PostgreSQL platforms, Kubernetes IaaS clusters, and zero-downtime deployment pipelines.",
    bio: "Elena leads distributed systems and multi-tenant SaaS architecture at Figit, specializing in high-availability cloud topologies and deterministic infrastructure automation.",
  },
  "marcus-chen": {
    id: "marcus-chen",
    name: "Marcus Chen",
    role: "Lead Hospitality Systems Engineer",
    credentials:
      "Lead architect of Figit Table QR ordering pipelines, signed session protocols, and real-time kitchen display synchronization.",
    bio: "Marcus directs product engineering for Figit Table, helping restaurants and cafes eliminate menu friction, prevent QR spoofing, and accelerate table turnover.",
  },
  "priya-nair": {
    id: "priya-nair",
    name: "Priya Nair",
    role: "Staff Web & Technical SEO Engineer",
    credentials:
      "Specializes in Next.js App Router performance, Core Web Vitals optimization, schema.org graphs, and AI answer-engine architecture.",
    bio: "Priya oversees interactive web engineering, accessibility compliance, and technical SEO/GEO/AEO implementation across Figit and client B2B SaaS launches.",
  },
};
