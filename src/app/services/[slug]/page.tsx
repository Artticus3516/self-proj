import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/ArticleLayout";
import { BlogArticleSchema } from "@/components/BlogArticleSchema";
import { AUTHORS } from "@/lib/content/authors";
import { SERVICE_PAGES } from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/site-config";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return SERVICE_PAGES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_PAGES.find((item) => item.slug === slug);
  if (!service) {
    return buildPageMetadata({
      title: "Service Not Found | Figit",
      description:
        "The requested engineering service page could not be found. Browse all Figit B2B SaaS, cloud, web, automation, MVP, and SEO services.",
      path: `/services/${slug}`,
      noIndex: true,
    });
  }

  const author = AUTHORS[service.authorId];
  return buildPageMetadata({
    title: service.title,
    description: service.description,
    path: service.path,
    keywords: service.keywords,
    type: "article",
    publishedTime: service.datePublished,
    modifiedTime: service.dateModified,
    authors: [author.name],
  });
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = SERVICE_PAGES.find((item) => item.slug === slug);
  if (!service) {
    notFound();
  }

  const author = AUTHORS[service.authorId];
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.h1, path: service.path },
  ];

  return (
    <>
      <BlogArticleSchema
        title={service.h1}
        description={service.description}
        path={service.path}
        datePublished={service.datePublished}
        dateModified={service.dateModified}
        authorName={author.name}
        authorRole={author.role}
        breadcrumbs={breadcrumbs}
        type="Article"
      />
      <ArticleLayout article={service} breadcrumbs={breadcrumbs} />
    </>
  );
}
