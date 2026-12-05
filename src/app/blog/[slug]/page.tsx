import { getPost } from "@/data/blog";
import { DATA } from "@/data/resume";
import { formatDate } from "@/lib/utils";
import { ArrowLeft, Clock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

function estimateReadingTime(html: string) {
  const words = html.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 220))} min read`;
}

export async function generateMetadata({
  params,
}: {
  params: {
    slug: string;
  };
}): Promise<Metadata | undefined> {
  const post = await getPost(params.slug);

  const {
    title,
    publishedAt: publishedTime,
    summary: description,
    image,
  } = post.metadata;
  const ogImage = image ? `${DATA.url}${image}` : `${DATA.url}/og?title=${title}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime,
      url: `${DATA.url}/blog/${post.slug}`,
      images: [
        {
          url: ogImage,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function Blog({
  params,
}: {
  params: {
    slug: string;
  };
}) {
  const post = await getPost(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <section id="blog" className="mx-auto w-full max-w-5xl space-y-6 pb-16 pt-20 sm:pt-24">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.metadata.title,
            datePublished: post.metadata.publishedAt,
            dateModified: post.metadata.publishedAt,
            description: post.metadata.summary,
            image: post.metadata.image
              ? `${DATA.url}${post.metadata.image}`
              : `${DATA.url}/og?title=${post.metadata.title}`,
            url: `${DATA.url}/blog/${post.slug}`,
            author: {
              "@type": "Person",
              name: DATA.name,
            },
          }),
        }}
      />

      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 rounded-xl border border-border/70 bg-card/70 px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" /> Back to Blog
      </Link>

      <div className="bento-surface p-6 sm:p-9">
        <div className="max-w-3xl space-y-3">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted-foreground">
            <span>{formatDate(post.metadata.publishedAt)}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3" /> {estimateReadingTime(post.source)}
            </span>
          </div>
          <h1 className="title text-3xl font-semibold tracking-tight sm:text-4xl">
            {post.metadata.title}
          </h1>
          <p className="text-sm leading-7 text-muted-foreground sm:text-base">
            {post.metadata.summary}
          </p>
        </div>
      </div>

      <article
        className="bento-surface prose prose-neutral max-w-none p-6 leading-7 dark:prose-invert sm:p-9"
        dangerouslySetInnerHTML={{ __html: post.source }}
      ></article>
    </section>
  );
}
