"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Play, Award, Terminal, Compass } from "lucide-react";
import { useAudience } from "./AudienceContext";
import { profile } from "@/data/profile";
import { academics } from "@/data/academics";
import { nowStatus } from "@/data/now";
import { vlogs } from "@/data/media";
import { linkedinProfile } from "@/data/linkedin";
import type { BlogPost } from "@/lib/content";
import type { ChessTelemetry, CodeforcesTelemetry, GitHubTelemetry } from "@/lib/integrations";

interface HomeBentoClientProps {
  cf: CodeforcesTelemetry;
  gh: GitHubTelemetry;
  chess: ChessTelemetry;
  blogs: BlogPost[];
}

export function HomeBentoClient({ cf, gh, chess, blogs }: HomeBentoClientProps) {
  const { mode } = useAudience();
  const isBrief = mode === "brief";

  const [selectedCourseCode, setSelectedCourseCode] = useState("CS1216H");
  const selectedCourse = useMemo(
    () => academics.courses.find((c) => c.code === selectedCourseCode) ?? academics.courses[0],
    [selectedCourseCode]
  );

  // Build responsive SVG polyline points from Codeforces rating history
  const cfPath = useMemo(() => {
    const pts = cf.history;
    if (pts.length < 2) return { path: "M 0 40 L 240 10", lastX: 240, lastY: 10 };
    const ratings = pts.map((p) => p.newRating);
    const minR = Math.min(...ratings) - 40;
    const maxR = Math.max(...ratings) + 40;
    const span = Math.max(maxR - minR, 1);

    const coords = pts.map((p, idx) => {
      const x = (idx / (pts.length - 1)) * 236 + 6;
      const y = 52 - ((p.newRating - minR) / span) * 42;
      return { x, y };
    });

    const d = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(" ");
    const last = coords[coords.length - 1];
    return { path: d, lastX: last.x, lastY: last.y };
  }, [cf]);

  const highlightedCourses = academics.courses.slice(0, 6);

  return (
    <div className="space-y-6">
      {/* Row 1: Editorial Hero + Currently Working On */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="folio-card rounded-2xl p-6 sm:p-8 lg:col-span-8 flex flex-col justify-between gap-6"
        >
          <div className="flex flex-col sm:flex-row items-start justify-between gap-6">
            <div className="space-y-3.5">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono-code"
                style={{ backgroundColor: "var(--folio-accent-soft)", color: "var(--folio-accent)" }}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "var(--folio-accent)" }} />
                <span>{isBrief ? "Executive Dossier · IIT Guwahati CSE" : "IIT Guwahati · B.Tech. CSE (2025–2029)"}</span>
              </div>

              <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.12]">
                {profile.headline}
              </h1>

              <p className="text-sm sm:text-base leading-relaxed max-w-2xl" style={{ color: "var(--folio-muted)" }}>
                {profile.bio}
              </p>
            </div>

            <div
              className="shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border flex flex-col items-center justify-center p-3 text-center"
              style={{ backgroundColor: "var(--folio-surface-alt)", borderColor: "var(--folio-border)" }}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-serif-display font-semibold mb-1"
                style={{ backgroundColor: "var(--folio-accent)", color: "#FFFFFF" }}
              >
                {profile.monogram}
              </div>
              <span className="text-xs font-mono-code" style={{ color: "var(--folio-muted)" }}>
                CPI {academics.currentCpi}
              </span>
            </div>
          </div>

          <div
            className="pt-4 border-t flex flex-wrap items-center justify-between gap-3"
            style={{ borderColor: "var(--folio-border)" }}
          >
            <div className="flex flex-wrap gap-2 text-xs font-mono-code">
              <span className="px-2.5 py-1 rounded-md border" style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}>
                ICPC Regionalist &rsquo;26
              </span>
              <span className="px-2.5 py-1 rounded-md border" style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}>
                AMS Derive Rank 4
              </span>
              <span className="px-2.5 py-1 rounded-md border" style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}>
                JEE Adv AIR 695
              </span>
              <span className="px-2.5 py-1 rounded-md border" style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}>
                RMO State Topper
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
              <a
                href={profile.socials.github.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
                style={{ color: "var(--folio-navy)" }}
              >
                GitHub <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={profile.socials.codeforces.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
                style={{ color: "var(--folio-navy)" }}
              >
                Codeforces <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={profile.socials.leetcode.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
                style={{ color: "var(--folio-navy)" }}
              >
                LeetCode <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={profile.socials.linkedin.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
                style={{ color: "var(--folio-navy)" }}
              >
                LinkedIn <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={chess.profileUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
                style={{ color: "var(--folio-navy)" }}
              >
                Chess.com <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.section>

        {/* Currently Working On / Now Card */}
        <motion.aside
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.06 }}
          className="folio-card rounded-2xl p-6 lg:col-span-4 flex flex-col justify-between gap-4"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-mono-code uppercase tracking-wider" style={{ color: "var(--folio-muted)" }}>
                Currently Working On
              </h2>
              <span className="text-xs font-mono-code" style={{ color: "var(--folio-accent)" }}>
                {nowStatus.updated}
              </span>
            </div>

            <ul className="space-y-3">
              {nowStatus.items.map((item) => (
                <li key={item.title} className="text-sm space-y-0.5">
                  <div className="flex items-center gap-2 font-semibold">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{
                        backgroundColor:
                          item.accent === "coral"
                            ? "var(--folio-accent)"
                            : item.accent === "navy"
                            ? "var(--folio-navy)"
                            : item.accent === "emerald"
                            ? "var(--folio-emerald)"
                            : "var(--folio-muted)",
                      }}
                    />
                    {"url" in item && item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        <span>{item.title}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span>{item.title}</span>
                    )}
                  </div>
                  <p className="text-xs pl-4 leading-relaxed" style={{ color: "var(--folio-muted)" }}>
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <Link
            href="/writing#journals"
            className="w-full py-2.5 px-3 rounded-xl border text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors hover:border-[var(--folio-accent)]"
            style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
          >
            <span>Open Field Journals</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </motion.aside>
      </div>

      {/* Row 2: Featured Projects + Live CF/GitHub Telemetry + IITG Transcript Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Projects & Telemetry */}
        <section className="folio-card folio-card-interactive rounded-2xl p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-display text-xl">Flagship Systems</h2>
              <Link href="/work" className="text-xs font-medium hover:underline" style={{ color: "var(--folio-accent)" }}>
                All 5 Projects &rarr;
              </Link>
            </div>

            <div className="space-y-2.5">
              {profile.projects.slice(0, 2).map((proj) => (
                <Link
                  key={proj.slug}
                  href={`/work#${proj.slug}`}
                  className="block p-3.5 rounded-xl border transition-colors hover:border-[var(--folio-accent)]"
                  style={{ backgroundColor: "var(--folio-surface-alt)", borderColor: "var(--folio-border)" }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold">{proj.title}</span>
                    {proj.badge && (
                      <span
                        className="shrink-0 text-xs font-mono-code px-2 py-0.5 rounded"
                        style={{ backgroundColor: "var(--folio-accent-soft)", color: "var(--folio-accent)" }}
                      >
                        {proj.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs mt-1 line-clamp-2" style={{ color: "var(--folio-muted)" }}>
                    {proj.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t space-y-1.5" style={{ borderColor: "var(--folio-border)" }}>
            <div className="flex items-center justify-between text-xs font-mono-code">
              <span style={{ color: "var(--folio-muted)" }}>
                Codeforces ({cf.source === "live" ? "Live" : "Cached"})
              </span>
              <span className="font-semibold" style={{ color: "var(--folio-navy)" }}>
                Max {cf.maxRating} ({cf.maxRank})
              </span>
            </div>
            <svg viewBox="0 0 248 60" className="w-full h-14 overflow-visible" aria-label="Codeforces rating trajectory">
              <path d={cfPath.path} fill="none" stroke="var(--folio-navy)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx={cfPath.lastX} cy={cfPath.lastY} r="4" fill="var(--folio-accent)" />
            </svg>
            <div className="flex items-center justify-between pt-1">
              <span className="text-xs font-mono-code" style={{ color: "var(--folio-muted)" }}>
                ICPC &amp; CodeFest &rsquo;27 Prep
              </span>
              <Link href="/cp" className="text-xs font-medium hover:underline" style={{ color: "var(--folio-accent)" }}>
                Full CP Analytics &rarr;
              </Link>
            </div>
          </div>
        </section>

        {/* Interactive IITG Transcript Matrix */}
        <section className="folio-card rounded-2xl p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-display text-xl">IITG Course Matrix</h2>
              <Link href="/academics" className="text-xs font-medium hover:underline" style={{ color: "var(--folio-accent)" }}>
                Full Card &rarr;
              </Link>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {highlightedCourses.map((course) => {
                const active = course.code === selectedCourse.code;
                return (
                  <button
                    key={course.code}
                    type="button"
                    onClick={() => setSelectedCourseCode(course.code)}
                    className="px-2.5 py-1 rounded-lg border text-xs font-mono-code cursor-pointer transition-colors"
                    style={{
                      borderColor: active ? "var(--folio-accent)" : "var(--folio-border)",
                      backgroundColor: active ? "var(--folio-accent-soft)" : "var(--folio-surface-alt)",
                      color: active ? "var(--folio-accent)" : "var(--folio-text)",
                    }}
                  >
                    {course.code} · {course.grade}
                  </button>
                );
              })}
            </div>

            <div
              className="p-3.5 rounded-xl border text-xs space-y-1.5"
              style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
            >
              <div className="text-sm font-semibold">
                {selectedCourse.code}: {selectedCourse.name}
              </div>
              <div className="font-mono-code" style={{ color: "var(--folio-navy)" }}>
                {selectedCourse.semester} · {selectedCourse.credits} Credits · Grade {selectedCourse.grade}
              </div>
              <p className="leading-relaxed" style={{ color: "var(--folio-muted)" }}>
                {selectedCourse.reflection}
              </p>
            </div>
          </div>

          <div
            className="pt-3 border-t flex items-center justify-between text-xs font-mono-code"
            style={{ borderColor: "var(--folio-border)", color: "var(--folio-muted)" }}
          >
            <span>Sem I: 9.51 · Sem II: 9.90</span>
            <span style={{ color: "var(--folio-emerald)" }}>CPI {academics.currentCpi}</span>
          </div>
        </section>

        {/* Third column changes subtly based on Story vs Recruiter Brief mode */}
        {isBrief ? (
          <section className="folio-card rounded-2xl p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-serif-display text-xl">Leadership &amp; GitHub</h2>
                <Link href="/resume" className="text-xs font-medium hover:underline" style={{ color: "var(--folio-accent)" }}>
                  Printable CV &rarr;
                </Link>
              </div>
              <div
                className="p-3.5 rounded-xl border text-xs space-y-1"
                style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
              >
                <div className="font-semibold text-sm flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" style={{ color: "var(--folio-accent)" }} aria-hidden="true" />
                  <span>{profile.responsibilities[0].role}</span>
                </div>
                <div style={{ color: "var(--folio-muted)" }}>
                  {profile.responsibilities[0].org} ({profile.responsibilities[0].period})
                </div>
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="font-mono-code flex items-center justify-between" style={{ color: "var(--folio-muted)" }}>
                  <span>GitHub ({gh.publicRepos} repos)</span>
                  <span>{gh.source === "live" ? "Live API" : "Snapshot"}</span>
                </div>
                {gh.recentRepos.slice(0, 2).map((r) => (
                  <a
                    key={r.name}
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block p-2.5 rounded-lg border hover:border-[var(--folio-navy)]"
                    style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
                  >
                    <div className="font-semibold truncate">{r.name}</div>
                    <div className="truncate mt-0.5" style={{ color: "var(--folio-muted)" }}>
                      {r.language}
                    </div>
                  </a>
                ))}
              </div>
            </div>
            <Link
              href="/academics"
              className="text-xs font-medium inline-flex items-center gap-1 hover:underline"
              style={{ color: "var(--folio-navy)" }}
            >
              <span>View all 9 national &amp; olympiad distinctions</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </section>
        ) : (
          <section className="folio-card folio-card-interactive rounded-2xl p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-serif-display text-xl">Vlogs, Photos &amp; Life</h2>
                <Link href="/media" className="text-xs font-medium hover:underline" style={{ color: "var(--folio-accent)" }}>
                  Open Theater &rarr;
                </Link>
              </div>

              <Link
                href="/media"
                className="cinema-surface block rounded-xl p-4 space-y-2.5 transition-transform hover:scale-[1.01]"
              >
                <div className="flex items-center justify-between text-xs font-mono-code" style={{ color: "#FF6B4A" }}>
                  <span>{vlogs[0].number}</span>
                  <span>{vlogs[0].duration}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm font-semibold leading-snug">{vlogs[0].title}</div>
                  <span
                    className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "#FF6B4A", color: "#FFFFFF" }}
                  >
                    <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  </span>
                </div>
              </Link>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div
                  className="p-3 rounded-xl border"
                  style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
                >
                  <div className="font-semibold">Manthan Dance</div>
                  <div style={{ color: "var(--folio-accent)" }}>Gold Medal &rsquo;26</div>
                </div>
                <div
                  className="p-3 rounded-xl border"
                  style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
                >
                  <div className="font-semibold">Batch Football</div>
                  <div style={{ color: "var(--folio-navy)" }}>Silver Medal &rsquo;26</div>
                </div>
              </div>
            </div>

            <Link
              href="/atlas"
              className="text-xs font-medium inline-flex items-center gap-1.5 hover:underline"
              style={{ color: "var(--folio-emerald)" }}
            >
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Explore Contest &amp; Campus Travel Atlas</span>
            </Link>
          </section>
        )}
      </div>

      {/* Row 3: Latest Writing + GitHub & Responsibility Footer Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <section className="folio-card rounded-2xl p-6 lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif-display text-2xl">Recent Blogs &amp; Opinions</h2>
            <Link href="/writing" className="text-xs font-medium hover:underline" style={{ color: "var(--folio-accent)" }}>
              Read Archive &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {blogs.slice(0, 2).map((post) => (
              <Link
                key={post.slug}
                href={`/writing/${post.slug}`}
                className="p-4 rounded-xl border transition-colors hover:border-[var(--folio-accent)] flex flex-col justify-between gap-3"
                style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono-code">
                    <span style={{ color: "var(--folio-accent)" }}>{post.category}</span>
                    <span style={{ color: "var(--folio-muted)" }}>{post.readTime}</span>
                  </div>
                  <h3 className="font-serif-display text-lg leading-snug">{post.title}</h3>
                </div>
                <p className="text-xs line-clamp-2 leading-relaxed" style={{ color: "var(--folio-muted)" }}>
                  {post.summary}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="folio-card rounded-2xl p-6 lg:col-span-4 flex flex-col justify-between gap-4">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono-code" style={{ color: "var(--folio-navy)" }}>
              <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Coding Club · IIT Guwahati</span>
            </div>
            <h2 className="font-serif-display text-xl">Senior Coordinator, CP Module</h2>
            <p className="text-xs leading-relaxed" style={{ color: "var(--folio-muted)" }}>
              {profile.responsibilities[0].summary}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-mono-code">
            <a
              href={chess.profileUrl}
              target="_blank"
              rel="noreferrer"
              title={`Blitz ${chess.blitzRating} · Bullet ${chess.bulletRating} · Tactics Peak ${chess.tacticsBest} · Puzzle Rush ${chess.puzzleRushBest}`}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border transition-colors hover:border-[var(--folio-accent)]"
              style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
            >
              <span>Chess.com @{chess.username}: {chess.rapidRating} Rapid</span>
              <span style={{ color: "var(--folio-emerald)" }}>({chess.source === "live" ? "Live" : "Cached"})</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
            <span className="px-2.5 py-1 rounded-md border" style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}>
              Codeforces {cf.maxRating}
            </span>
          </div>
        </section>
      </div>

      {/* Row 4: LinkedIn Profile Bio & Recent Posts Connector */}
      <section className="folio-card rounded-2xl p-6 space-y-4" aria-labelledby="linkedin-home-heading">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-mono-code uppercase" style={{ color: "var(--folio-navy)" }}>
              LinkedIn Profile &amp; Posts · /in/{linkedinProfile.handle}
            </div>
            <h2 id="linkedin-home-heading" className="font-serif-display text-2xl">
              {linkedinProfile.headline}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <a
              href={linkedinProfile.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-medium transition-colors hover:border-[var(--folio-navy)]"
              style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
            >
              <span>View LinkedIn Bio</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={linkedinProfile.postsFeedUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium"
              style={{ backgroundColor: "var(--folio-navy)", color: "#FFFFFF" }}
            >
              <span>Browse LinkedIn Posts</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
        <p className="text-sm leading-relaxed max-w-4xl" style={{ color: "var(--folio-muted)" }}>
          {linkedinProfile.about}
        </p>
      </section>
    </div>
  );
}
