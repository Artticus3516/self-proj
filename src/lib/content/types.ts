import type { FaqItemData } from "@/components/FaqAccordion";
import type { AuthorProfile } from "./authors";

export interface ArticleSection {
  id: string;
  heading: string;
  directAnswer: string;
  paragraphs: string[];
  listTitle?: string;
  listItems?: string[];
  subsections?: {
    heading: string;
    directAnswer: string;
    body: string;
  }[];
}

export interface ArticleComparisonTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleInternalLink {
  label: string;
  href: string;
  context: string;
}

export interface ArticleDocument {
  slug: string;
  path: string;
  pillarPath: "/figit-table" | "/services";
  pillarLabel: string;
  category:
    | "Figit Table"
    | "SaaS Engineering"
    | "IaaS Cloud"
    | "MVP & Product"
    | "Automation"
    | "SEO & GEO";
  title: string;
  description: string;
  h1: string;
  primaryKeyword: string;
  keywords: string[];
  authorId: AuthorProfile["id"];
  datePublished: string;
  dateModified: string;
  readTime: string;
  introParagraphs: string[];
  diagram: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption: string;
  };
  sections: ArticleSection[];
  comparisonTable: ArticleComparisonTable;
  faqs: FaqItemData[];
  relatedLinks: ArticleInternalLink[];
  cta: {
    heading: string;
    body: string;
    buttonLabel: string;
    href: string;
    trackingProduct?: "figit-table" | "service";
  };
}
