import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getAllBlogs, getBlogBySlug, renderMarkdownToHtml } from "@/lib/content";

export function generateStaticParams() {
  return getAllBlogs().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.summary,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const html = await renderMarkdownToHtml(post.content);

  return (
    <article className="space-y-8">
      <div className="space-y-4">
        <Link
          href="/writing"
          className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline"
          style={{ color: "var(--folio-muted)" }}
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Writing &amp; Journals</span>
        </Link>

        <header className="space-y-3 border-b pb-6" style={{ borderColor: "var(--folio-border)" }}>
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono-code">
            <span style={{ color: "var(--folio-accent)" }}>{post.category}</span>
            <span style={{ color: "var(--folio-muted)" }}>· {post.date}</span>
            <span style={{ color: "var(--folio-muted)" }}>· {post.readTime}</span>
          </div>
          <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl leading-tight max-w-4xl">
            {post.title}
          </h1>
          <p className="text-base leading-relaxed max-w-3xl" style={{ color: "var(--folio-muted)" }}>
            {post.summary}
          </p>
        </header>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div
          className="lg:col-span-8 folio-prose min-w-0"
          dangerouslySetInnerHTML={{ __html: html }}
        />

        <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
          {post.marginNote && (
            <div className="folio-card rounded-2xl p-5 space-y-2">
              <div className="text-xs font-mono-code uppercase" style={{ color: "var(--folio-accent)" }}>
                Margin Context
              </div>
              <p className="text-xs leading-relaxed" style={{ color: "var(--folio-muted)" }}>
                {post.marginNote}
              </p>
            </div>
          )}

          <div className="folio-card rounded-2xl p-5 space-y-3">
            <div className="text-xs font-mono-code uppercase" style={{ color: "var(--folio-navy)" }}>
              Topics
            </div>
            <div className="flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md text-xs font-mono-code"
                  style={{ backgroundColor: "var(--folio-surface-alt)", border: "1px solid var(--folio-border)" }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
