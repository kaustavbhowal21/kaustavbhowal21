"use client";

import React, { useMemo, useState } from "react";
import {
  Trophy,
  RefreshCw,
  ArrowUpRight,
  Flame,
  Target,
  Activity,
  Sparkles,
  CheckCircle2,
  Code2,
} from "lucide-react";
import { cpConfig } from "@/data/cp";
import type { FullCodeforcesAnalytics, LeetCodeStats } from "@/lib/integrations";

interface CpAnalyticsClientProps {
  initialCf: FullCodeforcesAnalytics;
  initialLeetCode: LeetCodeStats;
}

const PIE_COLORS = [
  "#E04F33",
  "#2563EB",
  "#0F766E",
  "#D97706",
  "#7C3AED",
  "#0891B2",
  "#DB2777",
  "#4F46E5",
  "#64748B",
];

function getRatingColor(rating: number): string {
  if (rating < 1200) return "#94A3B8";
  if (rating < 1400) return "#22C55E";
  if (rating < 1600) return "#06B6D4";
  if (rating < 1900) return "#3B82F6";
  if (rating < 2100) return "#A855F7";
  return "#F97316";
}

function formatShortDate(unixSeconds: number): string {
  return new Date(unixSeconds * 1000).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function CpAnalyticsClient({ initialCf, initialLeetCode }: CpAnalyticsClientProps) {
  const [cf, setCf] = useState<FullCodeforcesAnalytics>(initialCf);
  const [lc, setLc] = useState<LeetCodeStats>(initialLeetCode);
  const [lcInput, setLcInput] = useState(initialLeetCode.username || "");
  const [refreshing, setRefreshing] = useState(false);
  const [lcLoading, setLcLoading] = useState(false);

  const [hoveredContestIdx, setHoveredContestIdx] = useState<number | null>(null);
  const [hoveredDay, setHoveredDay] = useState<{ date: string; count: number } | null>(null);
  const [contestQuery, setContestQuery] = useState("");
  const [showAllContests, setShowAllContests] = useState(false);
  const [showAllTags, setShowAllTags] = useState(false);

  const refreshLive = async () => {
    setRefreshing(true);
    try {
      const qs = lcInput.trim() ? `?leetcode=${encodeURIComponent(lcInput.trim())}` : "";
      const res = await fetch(`/api/cp${qs}`, { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json.cf) setCf(json.cf);
        if (json.leetcode) setLc(json.leetcode);
      }
    } finally {
      setRefreshing(false);
    }
  };

  const fetchLeetCodeUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lcInput.trim()) return;
    setLcLoading(true);
    try {
      const res = await fetch(`/api/cp?leetcode=${encodeURIComponent(lcInput.trim())}`, {
        cache: "no-store",
      });
      if (res.ok) {
        const json = await res.json();
        if (json.leetcode) setLc(json.leetcode);
      }
    } finally {
      setLcLoading(false);
    }
  };

  // Codeforces rating chart geometry with official rank bands
  const chartData = useMemo(() => {
    const list = cf.contests;
    if (list.length === 0) return null;

    const minY = Math.min(800, ...list.map((c) => c.newRating)) - 80;
    const maxY = Math.max(1950, ...list.map((c) => c.newRating)) + 90;
    const ySpan = Math.max(maxY - minY, 1);

    const w = 680;
    const h = 230;
    const padL = 44;
    const padR = 14;
    const padT = 14;
    const padB = 26;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const toX = (idx: number) =>
      list.length === 1 ? padL + plotW / 2 : padL + (idx / (list.length - 1)) * plotW;
    const toY = (rating: number) => padT + plotH - ((rating - minY) / ySpan) * plotH;

    const points = list.map((c, idx) => ({
      ...c,
      x: toX(idx),
      y: toY(c.newRating),
    }));

    const pathD = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");

    const bands = [
      { from: minY, to: 1200, color: "rgba(148,163,184,0.18)", label: "1200" },
      { from: 1200, to: 1400, color: "rgba(34,197,94,0.16)", label: "1400" },
      { from: 1400, to: 1600, color: "rgba(6,182,212,0.17)", label: "1600" },
      { from: 1600, to: 1900, color: "rgba(59,130,246,0.16)", label: "1900" },
      { from: 1900, to: maxY, color: "rgba(168,85,247,0.16)", label: "" },
    ]
      .filter((b) => b.to > minY && b.from < maxY)
      .map((b) => {
        const top = toY(Math.min(b.to, maxY));
        const bottom = toY(Math.max(b.from, minY));
        return { ...b, y: top, height: Math.max(bottom - top, 0) };
      });

    return { w, h, padL, padR, padT, padB, plotW, plotH, points, pathD, bands, toY };
  }, [cf.contests]);

  const activeContest =
    hoveredContestIdx !== null && cf.contests[hoveredContestIdx]
      ? cf.contests[hoveredContestIdx]
      : cf.contests[cf.contests.length - 1];

  // Top 8 category tags + Other for SVG Donut Pie Chart
  const pieSlices = useMemo(() => {
    const top = cf.tags.slice(0, 8);
    const restCount = cf.tags.slice(8).reduce((acc, t) => acc + t.count, 0);
    const items = restCount > 0 ? [...top, { tag: "other tags", count: restCount, percentage: 0 }] : top;
    const total = items.reduce((a, b) => a + b.count, 0) || 1;
    const circumference = 2 * Math.PI * 64;

    let offset = 0;
    return items.map((item, idx) => {
      const frac = item.count / total;
      const dash = frac * circumference;
      const slice = {
        ...item,
        percent: (frac * 100).toFixed(1),
        color: PIE_COLORS[idx % PIE_COLORS.length],
        dashArray: `${dash.toFixed(2)} ${(circumference - dash).toFixed(2)}`,
        dashOffset: -offset,
      };
      offset += dash;
      return slice;
    });
  }, [cf.tags]);

  // Organize 365 heatmap days into columns of 7
  const heatmapWeeks = useMemo(() => {
    const weeks: typeof cf.heatmapDays[] = [];
    for (let i = 0; i < cf.heatmapDays.length; i += 7) {
      weeks.push(cf.heatmapDays.slice(i, i + 7));
    }
    return weeks;
  }, [cf.heatmapDays]);

  const maxRatingCount = useMemo(
    () => Math.max(1, ...cf.problemRatings.map((b) => b.count)),
    [cf.problemRatings]
  );

  const filteredContests = useMemo(() => {
    const q = contestQuery.trim().toLowerCase();
    const reversed = [...cf.contests].reverse();
    const list = q ? reversed.filter((c) => c.contestName.toLowerCase().includes(q)) : reversed;
    return showAllContests ? list : list.slice(0, 12);
  }, [cf.contests, contestQuery, showAllContests]);

  const acceptanceRate = cf.totalSubmissions
    ? ((cf.acceptedSubmissions / cf.totalSubmissions) * 100).toFixed(1)
    : "0.0";

  return (
    <div className="space-y-8">
      {/* Header & Recent Update Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <header className="folio-card rounded-2xl p-6 sm:p-7 lg:col-span-8 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono-code uppercase" style={{ color: "var(--folio-accent)" }}>
                Competitive Programming · Live API Dashboard
              </span>
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-mono-code"
                style={{
                  backgroundColor: cf.source === "live" ? "var(--folio-emerald-soft)" : "var(--folio-surface-alt)",
                  color: cf.source === "live" ? "var(--folio-emerald)" : "var(--folio-muted)",
                }}
              >
                {cf.source === "live" ? "Live Codeforces API" : "Cached Snapshot"}
              </span>
            </div>
            <h1 className="font-serif-display text-3xl sm:text-4xl">
              Algorithms, Contest Ratings &amp; Problem Analytics
            </h1>
            <p className="text-sm sm:text-base" style={{ color: "var(--folio-muted)" }}>
              Dynamic performance breakdown synced from Codeforces (<strong style={{ color: "var(--folio-text)" }}>@{cf.handle}</strong>) and LeetCode, alongside ICPC &amp; national contest milestones.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={refreshLive}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium cursor-pointer disabled:opacity-60"
              style={{ backgroundColor: "var(--folio-accent)", color: "#FFFFFF" }}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} aria-hidden="true" />
              <span>{refreshing ? "Syncing API..." : "Sync Live Stats"}</span>
            </button>
            <a
              href={cf.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-medium hover:border-[var(--folio-navy)]"
              style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
            >
              <span>Codeforces Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </header>

        {/* Small "Recent Update" Section */}
        <aside
          className="folio-card rounded-2xl p-6 lg:col-span-4 flex flex-col justify-between gap-3"
          aria-labelledby="cp-recent-update-heading"
          style={{ borderColor: "var(--folio-accent)" }}
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono-code">
              <span className="inline-flex items-center gap-1.5 uppercase" style={{ color: "var(--folio-accent)" }}>
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                Recent Update
              </span>
              <span style={{ color: "var(--folio-muted)" }}>{cpConfig.recentUpdate.updated}</span>
            </div>
            <h2 id="cp-recent-update-heading" className="font-serif-display text-2xl leading-snug">
              {cpConfig.recentUpdate.headline}
            </h2>
            <p className="text-xs leading-relaxed" style={{ color: "var(--folio-muted)" }}>
              {cpConfig.recentUpdate.details}
            </p>
          </div>
          <div
            className="inline-flex items-center gap-2 self-start px-2.5 py-1 rounded-md text-xs font-mono-code"
            style={{ backgroundColor: "var(--folio-accent-soft)", color: "var(--folio-accent)" }}
          >
            <Target className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{cpConfig.recentUpdate.status}: ICPC &amp; CodeFest 2027</span>
          </div>
        </aside>
      </div>

      {/* Codeforces KPI Summary Cards */}
      <section aria-label="Codeforces key metrics" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="folio-card rounded-xl p-4 space-y-1">
          <div className="text-xs font-mono-code" style={{ color: "var(--folio-muted)" }}>CF Rating</div>
          <div className="text-2xl font-mono-code font-semibold" style={{ color: getRatingColor(cf.rating) }}>
            {cf.rating}
          </div>
          <div className="text-xs capitalize" style={{ color: "var(--folio-muted)" }}>{cf.rank}</div>
        </div>
        <div className="folio-card rounded-xl p-4 space-y-1">
          <div className="text-xs font-mono-code" style={{ color: "var(--folio-muted)" }}>Max Rating</div>
          <div className="text-2xl font-mono-code font-semibold" style={{ color: getRatingColor(cf.maxRating) }}>
            {cf.maxRating}
          </div>
          <div className="text-xs capitalize" style={{ color: "var(--folio-muted)" }}>Peak {cf.maxRank}</div>
        </div>
        <div className="folio-card rounded-xl p-4 space-y-1">
          <div className="text-xs font-mono-code" style={{ color: "var(--folio-muted)" }}>Problems Solved</div>
          <div className="text-2xl font-mono-code font-semibold">{cf.uniqueSolvedAllTime}</div>
          <div className="text-xs" style={{ color: "var(--folio-muted)" }}>{cf.uniqueSolvedLastYear} in last year</div>
        </div>
        <div className="folio-card rounded-xl p-4 space-y-1">
          <div className="text-xs font-mono-code" style={{ color: "var(--folio-muted)" }}>Rated Contests</div>
          <div className="text-2xl font-mono-code font-semibold">{cf.contestsCount}</div>
          <div className="text-xs" style={{ color: "var(--folio-muted)" }}>Official rounds</div>
        </div>
        <div className="folio-card rounded-xl p-4 space-y-1">
          <div className="text-xs font-mono-code inline-flex items-center gap-1" style={{ color: "var(--folio-muted)" }}>
            <Flame className="w-3.5 h-3.5" style={{ color: "var(--folio-accent)" }} aria-hidden="true" />
            Max Streak
          </div>
          <div className="text-2xl font-mono-code font-semibold">{cf.maxStreakDays}d</div>
          <div className="text-xs" style={{ color: "var(--folio-muted)" }}>Current: {cf.currentStreakDays}d</div>
        </div>
        <div className="folio-card rounded-xl p-4 space-y-1">
          <div className="text-xs font-mono-code" style={{ color: "var(--folio-muted)" }}>Acceptance</div>
          <div className="text-2xl font-mono-code font-semibold" style={{ color: "var(--folio-emerald)" }}>
            {acceptanceRate}%
          </div>
          <div className="text-xs" style={{ color: "var(--folio-muted)" }}>
            {cf.acceptedSubmissions}/{cf.totalSubmissions} subs
          </div>
        </div>
      </section>

      {/* Rating Graph with CF Rank Bands */}
      <section className="folio-card rounded-2xl p-6 space-y-4" aria-labelledby="cf-rating-graph-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="cf-rating-graph-heading" className="font-serif-display text-2xl">
              Codeforces Rating Trajectory ({cf.contestsCount} Contests)
            </h2>
            <p className="text-xs mt-0.5" style={{ color: "var(--folio-muted)" }}>
              Hover or tap any contest node to inspect rank and rating delta.
            </p>
          </div>
          {activeContest && (
            <div
              className="px-3.5 py-2 rounded-xl border text-xs space-y-0.5"
              style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
            >
              <div className="font-semibold truncate max-w-xs">{activeContest.contestName}</div>
              <div className="font-mono-code flex items-center gap-2">
                <span>Rank #{activeContest.rank}</span>
                <span>·</span>
                <span>
                  {activeContest.oldRating} &rarr; <strong>{activeContest.newRating}</strong>
                </span>
                <span style={{ color: activeContest.delta >= 0 ? "var(--folio-emerald)" : "var(--folio-accent)" }}>
                  ({activeContest.delta >= 0 ? `+${activeContest.delta}` : activeContest.delta})
                </span>
              </div>
            </div>
          )}
        </div>

        {chartData && (
          <div className="overflow-x-auto">
            <svg
              viewBox={`0 0 ${chartData.w} ${chartData.h}`}
              className="w-full min-w-[540px] h-60"
              role="img"
              aria-label="Codeforces contest rating history chart"
            >
              {/* Colored rank tier bands */}
              {chartData.bands.map((b, i) => (
                <g key={i}>
                  <rect
                    x={chartData.padL}
                    y={b.y}
                    width={chartData.plotW}
                    height={b.height}
                    fill={b.color}
                  />
                  {b.label && (
                    <text
                      x={chartData.padL - 6}
                      y={chartData.toY(Number(b.label)) + 4}
                      textAnchor="end"
                      fontSize="11"
                      fill="var(--folio-muted)"
                      className="font-mono-code"
                    >
                      {b.label}
                    </text>
                  )}
                </g>
              ))}

              {/* Rating path */}
              <path
                d={chartData.pathD}
                fill="none"
                stroke="#F59E0B"
                strokeWidth="2.5"
                strokeLinejoin="round"
                strokeLinecap="round"
              />

              {/* Contest points */}
              {chartData.points.map((pt, idx) => {
                const isActive = idx === hoveredContestIdx || (hoveredContestIdx === null && idx === chartData.points.length - 1);
                return (
                  <g key={`${pt.contestId}-${idx}`}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isActive ? 5.5 : 3.2}
                      fill={isActive ? "var(--folio-accent)" : "#FDE68A"}
                      stroke="#111113"
                      strokeWidth="1.2"
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredContestIdx(idx)}
                      onClick={() => setHoveredContestIdx(idx)}
                    />
                  </g>
                );
              })}
            </svg>
          </div>
        )}
      </section>

      {/* 365-Day Activity Heatmap */}
      {heatmapWeeks.length > 0 && (
        <section className="folio-card cp-containment-panel rounded-2xl p-6 space-y-4" aria-labelledby="cf-heatmap-heading">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 id="cf-heatmap-heading" className="font-serif-display text-2xl">
                365-Day Solving Activity
              </h2>
              <p className="text-xs mt-0.5" style={{ color: "var(--folio-muted)" }}>
                {hoveredDay
                  ? `${hoveredDay.date}: ${hoveredDay.count} accepted submissions`
                  : `${cf.uniqueSolvedLastMonth} unique solves in the last 30 days · Max streak ${cf.maxStreakDays} days`}
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-mono-code" style={{ color: "var(--folio-muted)" }}>
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((lvl) => (
                <span
                  key={lvl}
                  className="w-3 h-3 rounded-sm inline-block border"
                  style={{
                    borderColor: "var(--folio-border)",
                    backgroundColor:
                      lvl === 0
                        ? "var(--folio-surface-alt)"
                        : lvl === 1
                        ? "rgba(16, 185, 129, 0.30)"
                        : lvl === 2
                        ? "rgba(16, 185, 129, 0.55)"
                        : lvl === 3
                        ? "rgba(16, 185, 129, 0.80)"
                        : "#059669",
                  }}
                />
              ))}
              <span>More</span>
            </div>
          </div>

          <div className="overflow-x-auto pb-1">
            <div className="inline-flex gap-1">
              {heatmapWeeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-1">
                  {week.map((day) => (
                    <button
                      key={day.date}
                      type="button"
                      onMouseEnter={() => setHoveredDay({ date: day.date, count: day.count })}
                      onFocus={() => setHoveredDay({ date: day.date, count: day.count })}
                      aria-label={`${day.date}: ${day.count} solved`}
                      title={`${day.date}: ${day.count} accepted`}
                      className="w-3 h-3 rounded-[3px] border cursor-pointer"
                      style={{
                        borderColor: "var(--folio-border)",
                        backgroundColor:
                          day.level === 0
                            ? "var(--folio-surface-alt)"
                            : day.level === 1
                            ? "rgba(16, 185, 129, 0.30)"
                            : day.level === 2
                            ? "rgba(16, 185, 129, 0.55)"
                            : day.level === 3
                            ? "rgba(16, 185, 129, 0.80)"
                            : "#059669",
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Pie Chart (Category Tags) & Problem Rating Distribution + Verdicts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Category Tags Donut Pie Chart */}
        <section className="folio-card rounded-2xl p-6 lg:col-span-6 space-y-5" aria-labelledby="cf-tags-heading">
          <div className="flex items-center justify-between">
            <div>
              <h2 id="cf-tags-heading" className="font-serif-display text-2xl">
                Tags &amp; Categories Solved (Pie Chart)
              </h2>
              <p className="text-xs mt-0.5" style={{ color: "var(--folio-muted)" }}>
                Distribution across {cf.tags.length} algorithmic problem categories
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAllTags((v) => !v)}
              className="text-xs font-medium cursor-pointer hover:underline"
              style={{ color: "var(--folio-accent)" }}
            >
              {showAllTags ? "Top 10" : `All ${cf.tags.length}`}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
            <div className="sm:col-span-5 flex justify-center">
              <svg viewBox="0 0 180 180" className="w-44 h-44" role="img" aria-label="Problem tags distribution pie chart">
                <g transform="rotate(-90 90 90)">
                  {pieSlices.map((s) => (
                    <circle
                      key={s.tag}
                      cx="90"
                      cy="90"
                      r="64"
                      fill="transparent"
                      stroke={s.color}
                      strokeWidth="26"
                      strokeDasharray={s.dashArray}
                      strokeDashoffset={s.dashOffset}
                    />
                  ))}
                </g>
                <text x="90" y="86" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--folio-text)" className="font-mono-code">
                  {cf.uniqueSolvedAllTime}
                </text>
                <text x="90" y="105" textAnchor="middle" fontSize="12" fill="var(--folio-muted)">
                  Solved
                </text>
              </svg>
            </div>

            <dl className="sm:col-span-7 space-y-2 text-xs">
              {pieSlices.map((s) => (
                <div key={s.tag} className="flex items-center justify-between gap-2">
                  <dt className="inline-flex items-center gap-2 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: s.color }} aria-hidden="true" />
                    <span className="truncate capitalize">{s.tag}</span>
                  </dt>
                  <dd className="font-mono-code shrink-0" style={{ color: "var(--folio-muted)" }}>
                    <strong style={{ color: "var(--folio-text)" }}>{s.count}</strong> ({s.percent}%)
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Detailed Tag Pills */}
          <div className="pt-3 border-t flex flex-wrap gap-1.5" style={{ borderColor: "var(--folio-border)" }}>
            {(showAllTags ? cf.tags : cf.tags.slice(0, 10)).map((t) => (
              <span
                key={t.tag}
                className="px-2.5 py-1 rounded-lg border text-xs font-mono-code"
                style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
              >
                {t.tag}: <strong>{t.count}</strong>
              </span>
            ))}
          </div>
        </section>

        {/* Problem Ratings Histogram + Verdicts Breakdown */}
        <section className="folio-card rounded-2xl p-6 lg:col-span-6 space-y-6" aria-labelledby="cf-ratings-heading">
          <div className="space-y-3">
            <div>
              <h2 id="cf-ratings-heading" className="font-serif-display text-2xl">
                Problem Ratings &amp; Verdicts
              </h2>
              <p className="text-xs mt-0.5" style={{ color: "var(--folio-muted)" }}>
                Difficulty spectrum from 800 up to 2900-rated problems
              </p>
            </div>

            <div className="space-y-2">
              {cf.problemRatings.map((bucket) => {
                const widthPct = Math.max(4, Math.round((bucket.count / maxRatingCount) * 100));
                return (
                  <div key={bucket.rating} className="grid grid-cols-12 items-center gap-2 text-xs font-mono-code">
                    <span className="col-span-2 text-right" style={{ color: "var(--folio-muted)" }}>
                      {bucket.rating}
                    </span>
                    <div className="col-span-8 h-4 rounded overflow-hidden" style={{ backgroundColor: "var(--folio-surface-alt)" }}>
                      <div
                        className="h-full rounded transition-all duration-300"
                        style={{
                          width: `${widthPct}%`,
                          backgroundColor: getRatingColor(bucket.rating),
                        }}
                      />
                    </div>
                    <span className="col-span-2 font-semibold">{bucket.count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t space-y-2.5" style={{ borderColor: "var(--folio-border)" }}>
            <div className="text-xs font-mono-code uppercase" style={{ color: "var(--folio-navy)" }}>
              Submission Verdicts ({cf.totalSubmissions} Total)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {cf.verdicts.slice(0, 6).map((v) => (
                <div
                  key={v.verdict}
                  className="p-2.5 rounded-xl border flex items-center justify-between gap-2"
                  style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
                >
                  <span className="truncate">{v.label}</span>
                  <span className="font-mono-code font-semibold shrink-0" style={{ color: v.verdict === "OK" ? "var(--folio-emerald)" : "var(--folio-text)" }}>
                    {v.count} ({v.percentage}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Contests Taken Part In Table */}
      <section className="folio-card cp-containment-panel rounded-2xl p-6 space-y-4" aria-labelledby="cf-contests-caption">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="cf-contests-caption" className="font-serif-display text-2xl">
              Contests Participated &amp; Rating Changes
            </h2>
            <p className="text-xs mt-0.5" style={{ color: "var(--folio-muted)" }}>
              Complete Codeforces rated contest log ({cf.contestsCount} rounds)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              type="search"
              value={contestQuery}
              onChange={(e) => setContestQuery(e.target.value)}
              placeholder="Filter contests..."
              aria-label="Filter Codeforces contests"
              className="px-3 py-1.5 rounded-lg border text-xs"
              style={{
                borderColor: "var(--folio-border)",
                backgroundColor: "var(--folio-bg)",
                color: "var(--folio-text)",
              }}
            />
            <button
              type="button"
              onClick={() => setShowAllContests((v) => !v)}
              className="px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer"
              style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
            >
              {showAllContests ? "Show Latest 12" : `Show All ${cf.contestsCount}`}
            </button>
          </div>
        </div>

        <div tabIndex={0} role="region" aria-labelledby="cf-contests-caption" className="cp-table-wrapper">
          <table className="cp-table">
            <caption className="sr-only">Codeforces rated contests and rating changes</caption>
            <thead>
              <tr>
                <th>Contest Name</th>
                <th>Date</th>
                <th>Rank</th>
                <th>Old &rarr; New</th>
                <th>&Delta; Rating</th>
              </tr>
            </thead>
            <tbody>
              {filteredContests.map((c) => (
                <tr key={`${c.contestId}-${c.timestamp}`}>
                  <th scope="row">{c.contestName}</th>
                  <td data-label="Date" className="font-mono-code" style={{ color: "var(--folio-muted)" }}>
                    {formatShortDate(c.timestamp)}
                  </td>
                  <td data-label="Rank" className="font-mono-code">
                    #{c.rank}
                  </td>
                  <td data-label="Rating" className="font-mono-code">
                    {c.oldRating} &rarr; <strong>{c.newRating}</strong>
                  </td>
                  <td
                    data-label="Delta"
                    className="font-mono-code font-semibold"
                    style={{ color: c.delta >= 0 ? "var(--folio-emerald)" : "var(--folio-accent)" }}
                  >
                    {c.delta >= 0 ? `+${c.delta}` : c.delta}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* LeetCode Profile & Difficulty Analytics */}
      <section className="folio-card rounded-2xl p-6 space-y-5" aria-labelledby="leetcode-heading">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono-code uppercase" style={{ color: "var(--folio-navy)" }}>
              <Code2 className="w-4 h-4" aria-hidden="true" />
              <span>LeetCode Profile &amp; Difficulty Analytics</span>
            </div>
            <h2 id="leetcode-heading" className="font-serif-display text-2xl sm:text-3xl">
              {lc.status === "loaded" ? `LeetCode (@${lc.username})` : "Connect LeetCode Account"}
            </h2>
          </div>

          <form onSubmit={fetchLeetCodeUser} className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={lcInput}
              onChange={(e) => setLcInput(e.target.value)}
              placeholder="Enter LeetCode username..."
              aria-label="LeetCode username"
              className="px-3 py-1.5 rounded-lg border text-xs font-mono-code"
              style={{
                borderColor: "var(--folio-border)",
                backgroundColor: "var(--folio-bg)",
                color: "var(--folio-text)",
              }}
            />
            <button
              type="submit"
              disabled={lcLoading}
              className="px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer disabled:opacity-60"
              style={{ backgroundColor: "var(--folio-navy)", color: "#FFFFFF" }}
            >
              {lcLoading ? "Fetching..." : "Load Live LeetCode"}
            </button>
          </form>
        </div>

        {lc.status === "loaded" ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div
              className="md:col-span-5 p-5 rounded-xl border flex flex-col sm:flex-row items-center gap-5"
              style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
            >
              {/* Difficulty Ring Donut */}
              <svg viewBox="0 0 140 140" className="w-32 h-32 shrink-0" role="img" aria-label="LeetCode difficulty distribution chart">
                {(() => {
                  const total = Math.max(lc.easySolved + lc.mediumSolved + lc.hardSolved, 1);
                  const circ = 2 * Math.PI * 50;
                  const segs = [
                    { val: lc.easySolved, color: "#10B981" },
                    { val: lc.mediumSolved, color: "#F59E0B" },
                    { val: lc.hardSolved, color: "#EF4444" },
                  ];
                  let offset = 0;
                  return (
                    <g transform="rotate(-90 70 70)">
                      {segs.map((s, idx) => {
                        const dash = (s.val / total) * circ;
                        const el = (
                          <circle
                            key={idx}
                            cx="70"
                            cy="70"
                            r="50"
                            fill="transparent"
                            stroke={s.color}
                            strokeWidth="16"
                            strokeDasharray={`${dash.toFixed(2)} ${(circ - dash).toFixed(2)}`}
                            strokeDashoffset={-offset}
                          />
                        );
                        offset += dash;
                        return el;
                      })}
                    </g>
                  );
                })()}
                <text x="70" y="67" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--folio-text)" className="font-mono-code">
                  {lc.totalSolved}
                </text>
                <text x="70" y="85" textAnchor="middle" fontSize="12" fill="var(--folio-muted)">
                  Solved
                </text>
              </svg>

              <div className="space-y-1 text-center sm:text-left">
                <div className="text-xs font-mono-code" style={{ color: lc.source === "live" ? "var(--folio-emerald)" : "var(--folio-muted)" }}>
                  {lc.source === "live" ? "Live LeetCode API" : "Cached Snapshot"}
                </div>
                <div className="text-sm font-semibold">
                  {lc.totalSolved} / {lc.totalQuestions || "4,000+"}
                </div>
                {lc.ranking && (
                  <div className="text-xs font-mono-code" style={{ color: "var(--folio-muted)" }}>
                    Rank: #{lc.ranking.toLocaleString()}
                  </div>
                )}
                <a
                  href={lc.profileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium pt-1 hover:underline"
                  style={{ color: "var(--folio-navy)" }}
                >
                  Open LeetCode Profile <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="md:col-span-7 space-y-3">
              {[
                { label: "Easy", solved: lc.easySolved, total: lc.totalEasy || 800, color: "#10B981" },
                { label: "Medium", solved: lc.mediumSolved, total: lc.totalMedium || 1700, color: "#F59E0B" },
                { label: "Hard", solved: lc.hardSolved, total: lc.totalHard || 750, color: "#EF4444" },
              ].map((diff) => {
                const pct = Math.min(100, Math.round((diff.solved / Math.max(diff.total, 1)) * 100));
                return (
                  <div
                    key={diff.label}
                    className="p-3.5 rounded-xl border space-y-1.5"
                    style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
                  >
                    <div className="flex items-center justify-between text-xs font-mono-code">
                      <span className="font-semibold" style={{ color: diff.color }}>
                        {diff.label}
                      </span>
                      <span>
                        <strong>{diff.solved}</strong> / {diff.total} ({pct}%)
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full overflow-hidden" style={{ backgroundColor: "var(--folio-border)" }}>
                      <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: diff.color }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div
            className="p-5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm"
            style={{ borderColor: "var(--folio-border)", backgroundColor: "var(--folio-surface-alt)" }}
          >
            <div className="space-y-1">
              <div className="font-semibold flex items-center gap-2">
                <Activity className="w-4 h-4" style={{ color: "var(--folio-navy)" }} aria-hidden="true" />
                <span>{lc.message ?? "LeetCode handle not linked yet."}</span>
              </div>
              <p className="text-xs" style={{ color: "var(--folio-muted)" }}>
                Set <code className="font-mono-code">leetcodeHandle</code> inside <code className="font-mono-code">src/data/cp.ts</code> or test any LeetCode username using the box above to see live Easy, Medium, and Hard solve counts.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Competitions Taken Part In & CP Achievements */}
      <section className="space-y-5" aria-labelledby="cp-achievements-heading">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5" style={{ color: "var(--folio-accent)" }} aria-hidden="true" />
          <h2 id="cp-achievements-heading" className="font-serif-display text-2xl sm:text-3xl">
            CP Competitions, Regionals &amp; Achievements
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {cpConfig.competitions.map((comp) => (
            <article key={comp.title} className="folio-card rounded-2xl p-5 flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono-code">
                  <span style={{ color: "var(--folio-accent)" }}>{comp.year}</span>
                  <span style={{ color: "var(--folio-muted)" }}>{comp.location}</span>
                </div>
                <h3 className="font-serif-display text-xl leading-snug">{comp.title}</h3>
                <div className="text-xs font-medium" style={{ color: "var(--folio-navy)" }}>
                  {comp.event}
                </div>
                <p className="text-xs leading-relaxed" style={{ color: "var(--folio-muted)" }}>
                  {comp.details}
                </p>
              </div>
              <div
                className="pt-2.5 border-t flex items-center gap-1.5 text-xs font-mono-code font-semibold"
                style={{ borderColor: "var(--folio-border)", color: "var(--folio-emerald)" }}
              >
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{comp.result}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
