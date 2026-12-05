import BlurFade from "@/components/magicui/blur-fade";
import { getBlogPosts } from "@/data/blog";
import { formatDate } from "@/lib/utils";
import { ArrowUpRight, Clock, NotebookPen } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Blog",
  description: "Engineering notes on frontend architecture, systems, and AI tooling.",
};

const BLUR_FADE_DELAY = 0.04;

function estimateReadingTime(html: string) {
  const words = html.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 220))} min read`;
}

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const sortedPosts = posts.sort((a, b) => {
    if (new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt)) {
      return -1;
    }
    return 1;
  });

  return (
    <section className="space-y-8 pb-16 pt-20 sm:pt-24">
      <BlurFade delay={BLUR_FADE_DELAY}>
        <div className="bento-surface space-y-4 p-6 sm:p-9">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-primary">
            <NotebookPen className="size-3.5" /> Engineering Logbook
          </div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
            Notes &amp;{" "}
            <span className="font-serif font-normal italic text-primary">
              deep dives.
            </span>
          </h1>
          <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            Essays on frontend performance, systems engineering, and building AI developer tools.
          </p>
        </div>
      </BlurFade>

      <div className="grid gap-4">
        {sortedPosts.map((post, id) => (
          <BlurFade delay={BLUR_FADE_DELAY * 2 + id * 0.05} key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="group block">
              <div className="bento-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted-foreground">
                  <div className="flex items-center gap-3">
                    <span>{formatDate(post.metadata.publishedAt)}</span>
                    <span className="inline-flex items-center gap-1 text-[11px]">
                      <Clock className="size-3" /> {estimateReadingTime(post.source)}
                    </span>
                  </div>
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>
                <h2 className="text-xl font-semibold tracking-tight transition-colors group-hover:text-primary">
                  {post.metadata.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {post.metadata.summary}
                </p>
              </div>
            </Link>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}
