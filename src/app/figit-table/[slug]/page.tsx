import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/ArticleLayout";
import { BlogArticleSchema } from "@/components/BlogArticleSchema";
import { AUTHORS } from "@/lib/content/authors";
import { FIGIT_TABLE_CLUSTERS } from "@/lib/content/figit-table-clusters";
import { buildPageMetadata } from "@/lib/site-config";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return FIGIT_TABLE_CLUSTERS.map((cluster) => ({
    slug: cluster.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = FIGIT_TABLE_CLUSTERS.find((item) => item.slug === slug);
  if (!article) {
    return buildPageMetadata({
      title: "Guide Not Found | Figit Table",
      description:
        "The requested Figit Table guide could not be found. Browse our QR code ordering system resources and product documentation.",
      path: `/figit-table/${slug}`,
      noIndex: true,
    });
  }

  const author = AUTHORS[article.authorId];
  return buildPageMetadata({
    title: article.title,
    description: article.description,
    path: article.path,
    keywords: article.keywords,
    type: "article",
    publishedTime: article.datePublished,
    modifiedTime: article.dateModified,
    authors: [author.name],
  });
}

export default async function FigitTableClusterPage({ params }: PageProps) {
  const { slug } = await params;
  const article = FIGIT_TABLE_CLUSTERS.find((item) => item.slug === slug);
  if (!article) {
    notFound();
  }

  const author = AUTHORS[article.authorId];
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Figit Table", path: "/figit-table" },
    { name: article.h1, path: article.path },
  ];

  return (
    <>
      <BlogArticleSchema
        title={article.h1}
        description={article.description}
        path={article.path}
        datePublished={article.datePublished}
        dateModified={article.dateModified}
        authorName={author.name}
        authorRole={author.role}
        breadcrumbs={breadcrumbs}
        type="Article"
      />
      <ArticleLayout article={article} breadcrumbs={breadcrumbs} />
    </>
  );
}
