"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import type { BlogPost, JournalEntry } from "@/lib/content";
import { linkedinProfile } from "@/data/linkedin";

interface WritingClientProps {
  blogs: BlogPost[];
  journals: JournalEntry[];
}

export function WritingClient({ blogs, journals }: WritingClientProps) {
  const [filter, setFilter] = useState<"all" | "blog" | "opinion">("all");
  const [journalTag, setJournalTag] = useState<string>("all");

  const filteredBlogs = useMemo(() => {
    if (filter === "all") return blogs;
    return blogs.filter((b) => b.kind === filter);
  }, [blogs, filter]);

  const allJournalTags = useMemo(() => {
    const s = new Set<string>();
    journals.forEach((j) => j.tags.forEach((t) => s.add(t)));
    return ["all", ...Array.from(s)];
  }, [journals]);

  const filteredJournals = useMemo(() => {
    if (journalTag === "all") return journals;
    return journals.filter((j) => j.tags.includes(journalTag));
  }, [journals, journalTag]);

  return (
    <div className="space-y-12">
      {/* Long-form Blogs & Opinions */}
      <section className="space-y-6" aria-labelledby="blogs-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="text-xs font-mono-code uppercase" style={{ color: "var(--folio-accent)" }}>
              Digital Garden · Essays &amp; Opinions
            </div>
            <h1 id="blogs-heading" className="font-serif-display text-3xl sm:text-4xl">
              Technical Blogs, Experiences &amp; Opinions
            </h1>
            <p className="text-sm sm:text-base max-w-2xl" style={{ color: "var(--folio-muted)" }}>
              Deep dives on Verilog RISC-V co-design, ALNS C++ optimization, KaTeX mathematical proofs, and honest reflections from IIT Guwahati.
            </p>
          </div>

          <div className="flex gap-2">
            {(["all", "blog", "opinion"] as const).map((kind) => (
              <button
                key={kind}
                type="button"
                onClick={() => setFilter(kind)}
                className="px-3 py-1.5 rounded-lg border text-xs font-medium capitalize cursor-pointer"
                style={{
                  borderColor: filter === kind ? "var(--folio-accent)" : "var(--folio-border)",
                  backgroundColor: filter === kind ? "var(--folio-accent-soft)" : "var(--folio-surface)",
                  color: filter === kind ? "var(--folio-accent)" : "var(--folio-text)",
                }}
              >
                {kind === "all" ? "All Essays" : `${kind}s`}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredBlogs.map((post) => (
            <Link
              key={post.slug}
              href={`/writing/${post.slug}`}
              className="folio-card folio-card-interactive rounded-2xl p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono-code">
                  <span style={{ color: "var(--folio-accent)" }}>
                    {post.category} · {post.kind.toUpperCase()}
                  </span>
                  <span style={{ color: "var(--folio-muted)" }}>
                    {post.date} · {post.readTime}
                  </span>
                </div>
                <h2 className="font-serif-display text-2xl leading-snug">{post.title}</h2>
                <p className="text-sm leading-relaxed" style={{ color: "var(--folio-muted)" }}>
                  {post.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t" style={{ borderColor: "var(--folio-border)" }}>
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-xs font-mono-code"
                      style={{ backgroundColor: "var(--folio-surface-alt)", color: "var(--folio-muted)" }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium" style={{ color: "var(--folio-navy)" }}>
                  Read <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Dated Micro-Journals */}
      <section id="journals" className="space-y-5 scroll-mt-24" aria-labelledby="journals-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="journals-heading" className="font-serif-display text-2xl sm:text-3xl">
              Personal Journals &amp; Short Notes
            </h2>
            <p className="text-sm mt-1" style={{ color: "var(--folio-muted)" }}>
              Quick dated logs capturing ideas, contest lessons, football evenings, and chess matches.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {allJournalTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setJournalTag(tag)}
                className="px-2.5 py-1 rounded-lg border text-xs font-mono-code cursor-pointer"
                style={{
                  borderColor: journalTag === tag ? "var(--folio-navy)" : "var(--folio-border)",
                  backgroundColor: journalTag === tag ? "var(--folio-navy-soft)" : "var(--folio-surface)",
                  color: journalTag === tag ? "var(--folio-navy)" : "var(--folio-muted)",
                }}
              >
                {tag === "all" ? "all" : `#${tag}`}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filteredJournals.map((entry) => (
            <article key={entry.slug} className="folio-card rounded-2xl p-5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-code">
                <div className="flex items-center gap-3">
                  <span style={{ color: "var(--folio-accent)" }}>{entry.date}</span>
                  <span className="inline-flex items-center gap-1" style={{ color: "var(--folio-muted)" }}>
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    {entry.location}
                  </span>
                </div>
                <span
                  className="px-2 py-0.5 rounded"
                  style={{ backgroundColor: "var(--folio-emerald-soft)", color: "var(--folio-emerald)" }}
                >
                  {entry.mood}
                </span>
              </div>

              <p className="text-sm leading-relaxed">{entry.content}</p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {entry.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded text-xs font-mono-code"
                    style={{ backgroundColor: "var(--folio-surface-alt)", color: "var(--folio-muted)" }}
                  >
                    #{t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* LinkedIn Bio & Posts Feed */}
      <section id="linkedin" className="folio-card rounded-2xl p-6 space-y-5 scroll-mt-24" aria-labelledby="linkedin-writing-heading">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-xs font-mono-code uppercase" style={{ color: "var(--folio-navy)" }}>
              LinkedIn Bio &amp; Recent Activity
            </div>
            <h2 id="linkedin-writing-heading" className="font-serif-display text-2xl sm:text-3xl">
              Updates &amp; Posts on LinkedIn
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--folio-muted)" }}>
              {linkedinProfile.about}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={linkedinProfile.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-medium hover:border-[var(--folio-navy)]"
              style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
            >
              <span>Profile Bio</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={linkedinProfile.postsFeedUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium"
              style={{ backgroundColor: "var(--folio-navy)", color: "#FFFFFF" }}
            >
              <span>All LinkedIn Posts</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {linkedinProfile.featuredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {linkedinProfile.featuredPosts.map((post) => (
              <div
                key={post.id}
                className="p-4 rounded-xl border space-y-3"
                style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-mono-code">
                  <span style={{ color: "var(--folio-muted)" }}>{post.date}</span>
                  <a
                    href={post.postUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                    style={{ color: "var(--folio-navy)" }}
                  >
                    Open Post <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
                <h3 className="font-serif-display text-lg">{post.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: "var(--folio-muted)" }}>
                  {post.excerpt}
                </p>
                {post.embedSrc && (
                  <iframe
                    src={post.embedSrc}
                    title={post.title}
                    loading="lazy"
                    className="w-full h-72 rounded-lg border"
                    style={{ borderColor: "var(--folio-border)" }}
                  />
                )}
              </div>
            ))}
          </div>
        ) : (
          <div
            className="p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
            style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
          >
            <p style={{ color: "var(--folio-muted)" }}>
              LinkedIn restricts unauthenticated scraping (`HTTP 999`), so live activity opens directly on your LinkedIn feed—or drop any post&rsquo;s official embed URL into{" "}
              <code className="font-mono-code">src/data/linkedin.ts</code> to render it inline here.
            </p>
            <a
              href={linkedinProfile.articlesFeedUrl}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 inline-flex items-center gap-1 font-medium hover:underline"
              style={{ color: "var(--folio-navy)" }}
            >
              <span>LinkedIn Articles</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </section>
    </div>
  );
}
