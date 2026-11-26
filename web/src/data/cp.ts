export interface CpCompetition {
  title: string;
  event: string;
  result: string;
  year: string;
  location: string;
  details: string;
}

export const cpConfig = {
  codeforcesHandle: "kaustavbhowal",
  codeforcesUrl: "https://codeforces.com/profile/kaustavbhowal",
  leetcodeHandle: "kaustav_bhowal",
  leetcodeUrl: "https://leetcode.com/u/kaustav_bhowal/",
  recentUpdate: {
    status: "Active Prep",
    headline: "Preparing for ICPC & CodeFest 2027",
    details:
      "Focusing on team contest simulations, advanced Dynamic Programming (Bitmask, Tree, Digit DP), graph flows, and high-speed C++ implementation.",
    updated: "November 2026",
  },
  competitions: [
    {
      title: "ICPC Asia Kanpur & Amritapuri Onsite Regionals",
      event: "ICPC 2026 · Team 'chal gaya toh theek'",
      result: "Regionalist · Rank 15 Selection Pool",
      year: "2026",
      location: "Kanpur & Amritapuri",
      details:
        "Qualified for both ICPC Asia Kanpur and ICPC Asia Amritapuri Onsite Regional Contests representing IIT Guwahati.",
    },
    {
      title: "IICPC QuantFest Grand Finale",
      event: "Inter-IIT Competitive Programming & Quant Conclave",
      result: "Rank 49 / 600+ (Regionals) · 57 / 11,000+ (Prelims)",
      year: "2026",
      location: "Chennai",
      details:
        "Competed on-site in Chennai after finishing inside the top 0.5% of over 11,000 preliminary contestants.",
    },
    {
      title: "AMS Derive'26 (Convergence Finals)",
      event: "Algorithms & Mathematics Society",
      result: "Rank 4 / 2,500+ Nationally",
      year: "2026",
      location: "IIT Bombay",
      details:
        "Secured All-India Rank 4 in quantitative finance and mathematical problem-solving finals at IIT Bombay.",
    },
    {
      title: "AMS Ascent'26",
      event: "C++ Performance & Systems Programming",
      result: "Rank 80 Round 1 (Top 133 Qualifier)",
      year: "2026",
      location: "National",
      details:
        "Advanced to Round 2 among top 133 competitors nationwide in low-latency C++ systems & algorithms.",
    },
    {
      title: "Senior Coordinator, CP Module",
      event: "Coding Club, IIT Guwahati",
      result: "Contests, Problem Setting & Training",
      year: "2026–2027",
      location: "IIT Guwahati",
      details:
        "Author original algorithmic problem sets, run institute-wide contests, and mentor junior competitive programmers.",
    },
    {
      title: "Regional Mathematics Olympiad (RMO)",
      event: "HBCSE · INMO Training Camp",
      result: "State Topper (83 / 102)",
      year: "2024",
      location: "ISI Kolkata",
      details:
        "Topped the state in RMO 2024 and attended the Indian National Mathematical Olympiad camp at ISI Kolkata.",
    },
  ] satisfies CpCompetition[],
};
