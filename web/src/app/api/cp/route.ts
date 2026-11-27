import { NextResponse } from "next/server";
import { cpConfig } from "@/data/cp";
import { getFullCodeforcesAnalytics, getLeetCodeStats } from "@/lib/integrations";

export const dynamic = "force-dynamic";

export async function GET() {
  const [cf, leetcode] = await Promise.all([
    getFullCodeforcesAnalytics(cpConfig.codeforcesHandle, true),
    getLeetCodeStats(cpConfig.leetcodeHandle, true),
  ]);

  return NextResponse.json(
    { cf, leetcode },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    }
  );
}
