import type { Metadata } from "next";
import { CpAnalyticsClient } from "@/components/CpAnalyticsClient";
import { cpConfig } from "@/data/cp";
import { getFullCodeforcesAnalytics, getLeetCodeStats } from "@/lib/integrations";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Competitive Programming & Live Analytics",
  description:
    "Live Codeforces analytics, rating history, tag pie charts, LeetCode difficulty stats, ICPC & contest achievements.",
};

export default async function CpPage() {
  const [cf, leetcode] = await Promise.all([
    getFullCodeforcesAnalytics(cpConfig.codeforcesHandle, true),
    getLeetCodeStats(cpConfig.leetcodeHandle, true),
  ]);

  return <CpAnalyticsClient initialCf={cf} initialLeetCode={leetcode} />;
}
