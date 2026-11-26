import { NextRequest, NextResponse } from "next/server";
import { cpConfig } from "@/data/cp";
import { getFullCodeforcesAnalytics, getLeetCodeStats } from "@/lib/integrations";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const lcParam = searchParams.get("leetcode");
  const cfHandle = searchParams.get("cf") || cpConfig.codeforcesHandle;
  const lcHandle = lcParam !== null ? lcParam : cpConfig.leetcodeHandle;

  const [cf, leetcode] = await Promise.all([
    getFullCodeforcesAnalytics(cfHandle, true),
    getLeetCodeStats(lcHandle, true),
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
