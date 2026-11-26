export interface CodeforcesTelemetry {
  handle: string;
  rating: number;
  maxRating: number;
  rank: string;
  maxRank: string;
  history: { contestName: string; newRating: number }[];
  source: "live" | "snapshot";
}

export interface CfContestRow {
  contestId: number;
  contestName: string;
  rank: number;
  oldRating: number;
  newRating: number;
  delta: number;
  timestamp: number;
}

export interface CfTagCount {
  tag: string;
  count: number;
  percentage: number;
}

export interface CfRatingBucket {
  rating: number;
  count: number;
}

export interface CfVerdictCount {
  verdict: string;
  label: string;
  count: number;
  percentage: number;
}

export interface CfHeatmapDay {
  date: string; // YYYY-MM-DD
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface FullCodeforcesAnalytics {
  handle: string;
  profileUrl: string;
  rating: number;
  maxRating: number;
  rank: string;
  maxRank: string;
  organization: string;
  contestsCount: number;
  totalSubmissions: number;
  acceptedSubmissions: number;
  uniqueSolvedAllTime: number;
  uniqueSolvedLastYear: number;
  uniqueSolvedLastMonth: number;
  maxStreakDays: number;
  currentStreakDays: number;
  contests: CfContestRow[];
  tags: CfTagCount[];
  problemRatings: CfRatingBucket[];
  verdicts: CfVerdictCount[];
  heatmapDays: CfHeatmapDay[];
  fetchedAt: string;
  source: "live" | "snapshot";
}

export interface LeetCodeStats {
  username: string;
  profileUrl: string;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  totalQuestions: number;
  totalEasy: number;
  totalMedium: number;
  totalHard: number;
  ranking: number | null;
  reputation: number | null;
  status: "loaded" | "unconfigured" | "not_found" | "error";
  source?: "live" | "snapshot";
  message?: string;
}

const FALLBACK_LEETCODE_KAUSTAV: LeetCodeStats = {
  username: "kaustav_bhowal",
  profileUrl: "https://leetcode.com/u/kaustav_bhowal/",
  totalSolved: 57,
  easySolved: 13,
  mediumSolved: 28,
  hardSolved: 16,
  totalQuestions: 4124,
  totalEasy: 978,
  totalMedium: 2152,
  totalHard: 994,
  ranking: 2592727,
  reputation: 0,
  status: "loaded",
  source: "snapshot",
};

export interface GitHubTelemetry {
  username: string;
  publicRepos: number;
  followers: number;
  recentRepos: { name: string; description: string; language: string; stars: number; url: string }[];
  source: "live" | "snapshot";
}

export interface ChessTelemetry {
  username: string;
  profileUrl: string;
  rapidRating: number;
  bestRapid: number;
  blitzRating: number;
  bulletRating: number;
  tacticsBest: number;
  puzzleRushBest: number;
  source: "live" | "snapshot";
}

const FALLBACK_CHESS: ChessTelemetry = {
  username: "kaustav311",
  profileUrl: "https://www.chess.com/member/kaustav311",
  rapidRating: 1384,
  bestRapid: 1457,
  blitzRating: 1150,
  bulletRating: 966,
  tacticsBest: 1868,
  puzzleRushBest: 53,
  source: "snapshot",
};

const FALLBACK_CF: CodeforcesTelemetry = {
  handle: "kaustavbhowal",
  rating: 1756,
  maxRating: 1781,
  rank: "expert",
  maxRank: "expert",
  history: [
    { contestName: "CF Round #1", newRating: 1320 },
    { contestName: "CF Round #2", newRating: 1465 },
    { contestName: "CF Round #3", newRating: 1588 },
    { contestName: "CF Round #4", newRating: 1644 },
    { contestName: "CF Round #5", newRating: 1781 },
    { contestName: "CF Round #6", newRating: 1756 },
  ],
  source: "snapshot",
};

const FALLBACK_FULL_CF: FullCodeforcesAnalytics = {
  handle: "kaustavbhowal",
  profileUrl: "https://codeforces.com/profile/kaustavbhowal",
  rating: 1756,
  maxRating: 1781,
  rank: "expert",
  maxRank: "expert",
  organization: "IIT Guwahati",
  contestsCount: 47,
  totalSubmissions: 1262,
  acceptedSubmissions: 539,
  uniqueSolvedAllTime: 532,
  uniqueSolvedLastYear: 490,
  uniqueSolvedLastMonth: 9,
  maxStreakDays: 27,
  currentStreakDays: 3,
  contests: [
    {
      contestId: 2269,
      contestName: "Codeforces Round 1124 (Div. 2)",
      rank: 986,
      oldRating: 1781,
      newRating: 1756,
      delta: -25,
      timestamp: 1790442300,
    },
    {
      contestId: 2267,
      contestName: "Codeforces Round 1123 (Div. 2)",
      rank: 547,
      oldRating: 1739,
      newRating: 1781,
      delta: 42,
      timestamp: 1790355000,
    },
    {
      contestId: 2263,
      contestName: "Codeforces Round 1120 (Div. 2)",
      rank: 944,
      oldRating: 1746,
      newRating: 1739,
      delta: -7,
      timestamp: 1789234500,
    },
  ],
  tags: [
    { tag: "greedy", count: 228, percentage: 21.8 },
    { tag: "math", count: 172, percentage: 16.5 },
    { tag: "implementation", count: 102, percentage: 9.8 },
    { tag: "constructive algorithms", count: 97, percentage: 9.3 },
    { tag: "brute force", count: 93, percentage: 8.9 },
    { tag: "dp", count: 90, percentage: 8.6 },
    { tag: "binary search", count: 77, percentage: 7.4 },
    { tag: "data structures", count: 63, percentage: 6.0 },
    { tag: "sortings", count: 63, percentage: 6.0 },
    { tag: "two pointers", count: 45, percentage: 4.3 },
    { tag: "dfs and similar", count: 39, percentage: 3.7 },
    { tag: "number theory", count: 38, percentage: 3.6 },
  ],
  problemRatings: [
    { rating: 800, count: 88 },
    { rating: 900, count: 20 },
    { rating: 1000, count: 25 },
    { rating: 1100, count: 28 },
    { rating: 1200, count: 44 },
    { rating: 1300, count: 30 },
    { rating: 1400, count: 33 },
    { rating: 1500, count: 39 },
    { rating: 1600, count: 39 },
    { rating: 1700, count: 19 },
    { rating: 1800, count: 22 },
    { rating: 1900, count: 22 },
    { rating: 2000, count: 15 },
    { rating: 2100, count: 6 },
    { rating: 2200, count: 5 },
    { rating: 2300, count: 2 },
  ],
  verdicts: [
    { verdict: "OK", label: "Accepted (OK)", count: 539, percentage: 42.7 },
    { verdict: "WRONG_ANSWER", label: "Wrong Answer", count: 522, percentage: 41.4 },
    { verdict: "TIME_LIMIT_EXCEEDED", label: "Time Limit Exceeded", count: 150, percentage: 11.9 },
    { verdict: "RUNTIME_ERROR", label: "Runtime Error", count: 22, percentage: 1.7 },
    { verdict: "MEMORY_LIMIT_EXCEEDED", label: "Memory Limit", count: 20, percentage: 1.6 },
    { verdict: "COMPILATION_ERROR", label: "Compilation Error", count: 7, percentage: 0.6 },
  ],
  heatmapDays: [],
  fetchedAt: "Cached Snapshot",
  source: "snapshot",
};

const FALLBACK_GH: GitHubTelemetry = {
  username: "kaustavbhowal21",
  publicRepos: 12,
  followers: 24,
  recentRepos: [
    {
      name: "Hardware-Accelerated-Battle-Tanks",
      description: "5-stage RV32IM RISC-V core + Custom-0 SIMD & Verilog physics accelerators on Artix-7.",
      language: "Verilog / C",
      stars: 0,
      url: "https://github.com/kaustavbhowal21",
    },
    {
      name: "Mobility-Optimization-ALNS",
      description: "C++ Adaptive Large Neighbourhood Search with Regret-k insertion for CVRP-PDTW.",
      language: "C++",
      stars: 0,
      url: "https://github.com/kaustavbhowal21",
    },
    {
      name: "Hackathon-Squad-Solver",
      description: "Fast conflict-free team selection heuristic with aggressive pruning.",
      language: "C++",
      stars: 0,
      url: "https://github.com/kaustavbhowal21",
    },
  ],
  source: "snapshot",
};

export async function getCodeforcesTelemetry(): Promise<CodeforcesTelemetry> {
  try {
    const [infoRes, ratingRes] = await Promise.all([
      fetch("https://codeforces.com/api/user.info?handles=kaustavbhowal", {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(3500),
      }),
      fetch("https://codeforces.com/api/user.rating?handle=kaustavbhowal", {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(3500),
      }),
    ]);

    if (!infoRes.ok || !ratingRes.ok) return FALLBACK_CF;

    const infoJson = await infoRes.json();
    const ratingJson = await ratingRes.json();
    if (infoJson.status !== "OK" || !infoJson.result?.[0]) return FALLBACK_CF;

    const u = infoJson.result[0];
    const rawHistory = Array.isArray(ratingJson.result) ? ratingJson.result.slice(-8) : [];

    return {
      handle: u.handle ?? "kaustavbhowal",
      rating: typeof u.rating === "number" ? u.rating : FALLBACK_CF.rating,
      maxRating: typeof u.maxRating === "number" ? u.maxRating : FALLBACK_CF.maxRating,
      rank: u.rank ?? FALLBACK_CF.rank,
      maxRank: u.maxRank ?? FALLBACK_CF.maxRank,
      history:
        rawHistory.length > 1
          ? rawHistory.map((item: { contestName?: string; newRating?: number }) => ({
              contestName: item.contestName ?? "Contest",
              newRating: item.newRating ?? 1500,
            }))
          : FALLBACK_CF.history,
      source: "live",
    };
  } catch {
    return FALLBACK_CF;
  }
}

interface RawCfSubmission {
  creationTimeSeconds: number;
  verdict?: string;
  problem?: {
    contestId?: number;
    index?: string;
    name?: string;
    rating?: number;
    tags?: string[];
  };
}

interface RawCfRatingChange {
  contestId: number;
  contestName: string;
  rank: number;
  ratingUpdateTimeSeconds: number;
  oldRating: number;
  newRating: number;
}

function formatDayKey(unixSeconds: number): string {
  return new Date(unixSeconds * 1000).toISOString().slice(0, 10);
}

const VERDICT_LABELS: Record<string, string> = {
  OK: "Accepted (OK)",
  WRONG_ANSWER: "Wrong Answer",
  TIME_LIMIT_EXCEEDED: "Time Limit Exceeded",
  MEMORY_LIMIT_EXCEEDED: "Memory Limit",
  RUNTIME_ERROR: "Runtime Error",
  COMPILATION_ERROR: "Compilation Error",
  IDLENESS_LIMIT_EXCEEDED: "Idleness Limit",
};

export async function getFullCodeforcesAnalytics(
  handle = "kaustavbhowal",
  bypassCache = false
): Promise<FullCodeforcesAnalytics> {
  try {
    const fetchOpts: RequestInit = bypassCache
      ? { cache: "no-store", signal: AbortSignal.timeout(7000) }
      : { next: { revalidate: 300 }, signal: AbortSignal.timeout(7000) };

    const [infoRes, ratingRes, statusRes] = await Promise.all([
      fetch(`https://codeforces.com/api/user.info?handles=${encodeURIComponent(handle)}`, fetchOpts),
      fetch(`https://codeforces.com/api/user.rating?handle=${encodeURIComponent(handle)}`, fetchOpts),
      fetch(`https://codeforces.com/api/user.status?handle=${encodeURIComponent(handle)}`, fetchOpts),
    ]);

    if (!infoRes.ok || !ratingRes.ok || !statusRes.ok) return FALLBACK_FULL_CF;

    const [infoJson, ratingJson, statusJson] = await Promise.all([
      infoRes.json(),
      ratingRes.json(),
      statusRes.json(),
    ]);

    if (infoJson.status !== "OK" || !infoJson.result?.[0]) return FALLBACK_FULL_CF;

    const u = infoJson.result[0];
    const rawContests: RawCfRatingChange[] = Array.isArray(ratingJson.result) ? ratingJson.result : [];
    const rawSubs: RawCfSubmission[] = Array.isArray(statusJson.result) ? statusJson.result : [];

    const contests: CfContestRow[] = rawContests.map((c) => ({
      contestId: c.contestId,
      contestName: c.contestName,
      rank: c.rank,
      oldRating: c.oldRating,
      newRating: c.newRating,
      delta: c.newRating - c.oldRating,
      timestamp: c.ratingUpdateTimeSeconds,
    }));

    const solvedAll = new Set<string>();
    const solvedYear = new Set<string>();
    const solvedMonth = new Set<string>();
    const tagMap = new Map<string, number>();
    const ratingMap = new Map<number, number>();
    const verdictMap = new Map<string, number>();
    const dailySolvedCount = new Map<string, number>();

    const nowSec = Math.floor(Date.now() / 1000);
    const oneYearAgo = nowSec - 365 * 86400;
    const oneMonthAgo = nowSec - 30 * 86400;

    let acceptedSubmissions = 0;

    for (const sub of rawSubs) {
      const verdict = sub.verdict ?? "OTHER";
      verdictMap.set(verdict, (verdictMap.get(verdict) ?? 0) + 1);

      if (verdict === "OK" && sub.problem) {
        acceptedSubmissions += 1;
        const probKey = `${sub.problem.contestId ?? "gym"}-${sub.problem.index ?? ""}-${sub.problem.name ?? ""}`;
        const dayKey = formatDayKey(sub.creationTimeSeconds);
        dailySolvedCount.set(dayKey, (dailySolvedCount.get(dayKey) ?? 0) + 1);

        if (sub.creationTimeSeconds >= oneYearAgo) solvedYear.add(probKey);
        if (sub.creationTimeSeconds >= oneMonthAgo) solvedMonth.add(probKey);

        if (!solvedAll.has(probKey)) {
          solvedAll.add(probKey);
          for (const tag of sub.problem.tags ?? []) {
            tagMap.set(tag, (tagMap.get(tag) ?? 0) + 1);
          }
          if (typeof sub.problem.rating === "number") {
            ratingMap.set(sub.problem.rating, (ratingMap.get(sub.problem.rating) ?? 0) + 1);
          }
        }
      }
    }

    // Build 365-day activity grid + streaks (anchored to latest activity or today)
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);
    const todayMs = today.getTime();
    const heatmapDays: CfHeatmapDay[] = [];

    for (let i = 364; i >= 0; i--) {
      const d = new Date(todayMs - i * 86400000);
      const key = d.toISOString().slice(0, 10);
      const count = dailySolvedCount.get(key) ?? 0;
      const level: 0 | 1 | 2 | 3 | 4 =
        count === 0 ? 0 : count === 1 ? 1 : count <= 3 ? 2 : count <= 6 ? 3 : 4;
      heatmapDays.push({ date: key, count, level });
    }

    // Compute max streak across all active days & current streak ending today/yesterday
    const sortedDays = Array.from(dailySolvedCount.keys()).sort();
    let maxStreakDays = 0;
    let running = 0;
    let prevDayMs: number | null = null;
    for (const dayStr of sortedDays) {
      const ms = Date.parse(`${dayStr}T00:00:00Z`);
      if (prevDayMs !== null && ms - prevDayMs === 86400000) {
        running += 1;
      } else {
        running = 1;
      }
      if (running > maxStreakDays) maxStreakDays = running;
      prevDayMs = ms;
    }

    let currentStreakDays = 0;
    for (let i = 0; i < 365; i++) {
      const key = new Date(todayMs - i * 86400000).toISOString().slice(0, 10);
      if ((dailySolvedCount.get(key) ?? 0) > 0) {
        currentStreakDays += 1;
      } else if (i === 0) {
        // Allow streak to stay active if today has 0 solves so far but yesterday had solves
        continue;
      } else {
        break;
      }
    }

    const totalTagOccurrences = Array.from(tagMap.values()).reduce((a, b) => a + b, 0) || 1;
    const tags: CfTagCount[] = Array.from(tagMap.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([tag, count]) => ({
        tag,
        count,
        percentage: Number(((count / totalTagOccurrences) * 100).toFixed(1)),
      }));

    const problemRatings: CfRatingBucket[] = Array.from(ratingMap.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([rating, count]) => ({ rating, count }));

    const totalSubs = rawSubs.length || 1;
    const verdicts: CfVerdictCount[] = Array.from(verdictMap.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([verdict, count]) => ({
        verdict,
        label: VERDICT_LABELS[verdict] ?? verdict.replace(/_/g, " "),
        count,
        percentage: Number(((count / totalSubs) * 100).toFixed(1)),
      }));

    return {
      handle: u.handle ?? handle,
      profileUrl: `https://codeforces.com/profile/${encodeURIComponent(u.handle ?? handle)}`,
      rating: typeof u.rating === "number" ? u.rating : FALLBACK_FULL_CF.rating,
      maxRating: typeof u.maxRating === "number" ? u.maxRating : FALLBACK_FULL_CF.maxRating,
      rank: u.rank ?? FALLBACK_FULL_CF.rank,
      maxRank: u.maxRank ?? FALLBACK_FULL_CF.maxRank,
      organization: u.organization ?? "IIT Guwahati",
      contestsCount: contests.length,
      totalSubmissions: rawSubs.length,
      acceptedSubmissions,
      uniqueSolvedAllTime: solvedAll.size,
      uniqueSolvedLastYear: solvedYear.size,
      uniqueSolvedLastMonth: solvedMonth.size,
      maxStreakDays,
      currentStreakDays,
      contests,
      tags,
      problemRatings,
      verdicts,
      heatmapDays,
      fetchedAt: new Date().toISOString(),
      source: "live",
    };
  } catch {
    return FALLBACK_FULL_CF;
  }
}

export async function getLeetCodeStats(username: string | null, bypassCache = false): Promise<LeetCodeStats> {
  if (!username || !username.trim()) {
    return {
      username: "",
      profileUrl: "https://leetcode.com/",
      totalSolved: 0,
      easySolved: 0,
      mediumSolved: 0,
      hardSolved: 0,
      totalQuestions: 0,
      totalEasy: 0,
      totalMedium: 0,
      totalHard: 0,
      ranking: null,
      reputation: null,
      status: "unconfigured",
      message: "Set your LeetCode handle in src/data/cp.ts or test a handle live above.",
    };
  }

  const cleanHandle = username.trim().replace(/^https?:\/\/(www\.)?leetcode\.com\/(u\/)?/i, "").replace(/\/+$/, "");

  try {
    const fetchOpts: RequestInit = bypassCache
      ? { cache: "no-store", signal: AbortSignal.timeout(6000) }
      : { next: { revalidate: 300 }, signal: AbortSignal.timeout(6000) };

    const res = await fetch(`https://leetcode-api-faisalshohag.vercel.app/${encodeURIComponent(cleanHandle)}`, fetchOpts);
    if (!res.ok) {
      if (cleanHandle === "kaustav_bhowal") return FALLBACK_LEETCODE_KAUSTAV;
      return {
        username: cleanHandle,
        profileUrl: `https://leetcode.com/u/${encodeURIComponent(cleanHandle)}/`,
        totalSolved: 0,
        easySolved: 0,
        mediumSolved: 0,
        hardSolved: 0,
        totalQuestions: 0,
        totalEasy: 0,
        totalMedium: 0,
        totalHard: 0,
        ranking: null,
        reputation: null,
        status: "error",
        message: `LeetCode API returned HTTP ${res.status}.`,
      };
    }

    const data = await res.json();
    if (Array.isArray(data.errors) && data.errors.length > 0) {
      return {
        username: cleanHandle,
        profileUrl: `https://leetcode.com/u/${encodeURIComponent(cleanHandle)}/`,
        totalSolved: 0,
        easySolved: 0,
        mediumSolved: 0,
        hardSolved: 0,
        totalQuestions: 0,
        totalEasy: 0,
        totalMedium: 0,
        totalHard: 0,
        ranking: null,
        reputation: null,
        status: "not_found",
        message: `LeetCode user "${cleanHandle}" was not found.`,
      };
    }

    return {
      username: cleanHandle,
      profileUrl: `https://leetcode.com/u/${encodeURIComponent(cleanHandle)}/`,
      totalSolved: Number(data.totalSolved ?? 0),
      easySolved: Number(data.easySolved ?? 0),
      mediumSolved: Number(data.mediumSolved ?? 0),
      hardSolved: Number(data.hardSolved ?? 0),
      totalQuestions: Number(data.totalQuestions ?? 0),
      totalEasy: Number(data.totalEasy ?? 0),
      totalMedium: Number(data.totalMedium ?? 0),
      totalHard: Number(data.totalHard ?? 0),
      ranking: typeof data.ranking === "number" ? data.ranking : null,
      reputation: typeof data.reputation === "number" ? data.reputation : null,
      status: "loaded",
      source: "live",
    };
  } catch {
    if (cleanHandle === "kaustav_bhowal") return FALLBACK_LEETCODE_KAUSTAV;
    return {
      username: cleanHandle,
      profileUrl: `https://leetcode.com/u/${encodeURIComponent(cleanHandle)}/`,
      totalSolved: 0,
      easySolved: 0,
      mediumSolved: 0,
      hardSolved: 0,
      totalQuestions: 0,
      totalEasy: 0,
      totalMedium: 0,
      totalHard: 0,
      ranking: null,
      reputation: null,
      status: "error",
      message: "Unable to reach LeetCode stats endpoint right now.",
    };
  }
}

export async function getGitHubTelemetry(): Promise<GitHubTelemetry> {
  try {
    const headers: HeadersInit = { Accept: "application/vnd.github+json" };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const [userRes, reposRes] = await Promise.all([
      fetch("https://api.github.com/users/kaustavbhowal21", {
        headers,
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(3500),
      }),
      fetch("https://api.github.com/users/kaustavbhowal21/repos?sort=updated&per_page=4", {
        headers,
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(3500),
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) return FALLBACK_GH;

    const userJson = await userRes.json();
    const reposJson = await reposRes.json();

    return {
      username: userJson.login ?? "kaustavbhowal21",
      publicRepos: typeof userJson.public_repos === "number" ? userJson.public_repos : FALLBACK_GH.publicRepos,
      followers: typeof userJson.followers === "number" ? userJson.followers : FALLBACK_GH.followers,
      recentRepos:
        Array.isArray(reposJson) && reposJson.length > 0
          ? reposJson.map((r: { name: string; description: string | null; language: string | null; stargazers_count: number; html_url: string }) => ({
              name: r.name,
              description: r.description ?? "Systems / Algorithms repository.",
              language: r.language ?? "Code",
              stars: r.stargazers_count ?? 0,
              url: r.html_url,
            }))
          : FALLBACK_GH.recentRepos,
      source: "live",
    };
  } catch {
    return FALLBACK_GH;
  }
}

export async function getChessTelemetry(): Promise<ChessTelemetry> {
  try {
    const res = await fetch("https://api.chess.com/pub/player/kaustav311/stats", {
      headers: {
        "User-Agent": "kaustav-portfolio/1.0 (https://kaustavbhowal.dev)",
        Accept: "application/json",
      },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(3500),
    });

    if (!res.ok) return FALLBACK_CHESS;
    const data = await res.json();

    return {
      username: "kaustav311",
      profileUrl: "https://www.chess.com/member/kaustav311",
      rapidRating: typeof data?.chess_rapid?.last?.rating === "number" ? data.chess_rapid.last.rating : FALLBACK_CHESS.rapidRating,
      bestRapid: typeof data?.chess_rapid?.best?.rating === "number" ? data.chess_rapid.best.rating : FALLBACK_CHESS.bestRapid,
      blitzRating: typeof data?.chess_blitz?.last?.rating === "number" ? data.chess_blitz.last.rating : FALLBACK_CHESS.blitzRating,
      bulletRating: typeof data?.chess_bullet?.last?.rating === "number" ? data.chess_bullet.last.rating : FALLBACK_CHESS.bulletRating,
      tacticsBest: typeof data?.tactics?.highest?.rating === "number" ? data.tactics.highest.rating : FALLBACK_CHESS.tacticsBest,
      puzzleRushBest: typeof data?.puzzle_rush?.best?.score === "number" ? data.puzzle_rush.best.score : FALLBACK_CHESS.puzzleRushBest,
      source: "live",
    };
  } catch {
    return FALLBACK_CHESS;
  }
}
