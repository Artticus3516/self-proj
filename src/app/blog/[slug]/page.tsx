import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/ArticleLayout";
import { BlogArticleSchema } from "@/components/BlogArticleSchema";
import { AUTHORS } from "@/lib/content/authors";
import { BLOG_POSTS } from "@/lib/content/blog-posts";
import { buildPageMetadata } from "@/lib/site-config";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);
  if (!post) {
    return buildPageMetadata({
      title: "Article Not Found | Figit Engineering Blog",
      description:
        "The requested engineering article could not be found. Browse all Figit guides on SaaS, IaaS, automation, SEO, and QR ordering.",
      path: `/blog/${slug}`,
      noIndex: true,
    });
  }

  const author = AUTHORS[post.authorId];
  return buildPageMetadata({
    title: post.title,
    description: post.description,
    path: post.path,
    keywords: post.keywords,
    type: "article",
    publishedTime: post.datePublished,
    modifiedTime: post.dateModified,
    authors: [author.name],
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);
  if (!post) {
    notFound();
  }

  const author = AUTHORS[post.authorId];
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.h1, path: post.path },
  ];

  return (
    <>
      <BlogArticleSchema
        title={post.h1}
        description={post.description}
        path={post.path}
        datePublished={post.datePublished}
        dateModified={post.dateModified}
        authorName={author.name}
        authorRole={author.role}
        breadcrumbs={breadcrumbs}
        type="BlogPosting"
      />
      <ArticleLayout article={post} breadcrumbs={breadcrumbs} />
    </>
  );
}
