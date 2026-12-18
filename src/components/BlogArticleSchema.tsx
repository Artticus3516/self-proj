import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  serializeJsonLd,
  type BreadcrumbItem,
} from "@/lib/schema";

interface BlogArticleSchemaProps {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  authorName: string;
  authorRole: string;
  breadcrumbs: BreadcrumbItem[];
  type?: "Article" | "BlogPosting";
}

export function BlogArticleSchema({
  title,
  description,
  path,
  datePublished,
  dateModified,
  authorName,
  authorRole,
  breadcrumbs,
  type = "Article",
}: BlogArticleSchemaProps) {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(breadcrumbs);
  const articleJsonLd = buildArticleJsonLd({
    title,
    description,
    path,
    datePublished,
    dateModified,
    authorName,
    authorRole,
    type,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(articleJsonLd),
        }}
      />
    </>
  );
}

export default BlogArticleSchema;
