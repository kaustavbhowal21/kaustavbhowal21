export interface ProjectItem {
  slug: string;
  title: string;
  period: string;
  badge?: string;
  category: "Hardware & Systems" | "Optimization & C++" | "Quant & ML";
  stack: string[];
  summary: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  githubUrl: string;
  interactiveType?: "fpga" | "alns";
}

export interface AchievementItem {
  title: string;
  detail: string;
  year: string;
  tier: "National / ICPC" | "Quant & Systems" | "Olympiad & Entrance";
  location?: string;
}

export const profile = {
  name: "Kaustav Bhowal",
  monogram: "KB",
  headline: "Engineering Systems, Algorithms & Stories from IIT Guwahati.",
  tagline: "B.Tech. Computer Science & Engineering (2025–2029) · CPI 9.71 · ICPC Regionalist 2026",
  bio: "I build hardware-accelerated RISC-V cores on FPGAs, high-throughput C++ routing heuristics, and game-theoretic ML agents—while documenting campus life, competitive contests, technical deep dives, and vlogs at IIT Guwahati.",
  location: "IIT Guwahati, Assam, India",
  email: "k.bhowal@iitg.ac.in",
  socials: {
    github: {
      handle: "kaustavbhowal21",
      url: "https://github.com/kaustavbhowal21",
    },
    linkedin: {
      handle: "kaustav-bhowal-195010370",
      url: "https://www.linkedin.com/in/kaustav-bhowal-195010370/",
    },
    codeforces: {
      handle: "kaustavbhowal",
      url: "https://codeforces.com/profile/kaustavbhowal",
      rank: "Expert",
      maxRating: 1781,
    },
    leetcode: {
      handle: "kaustav_bhowal",
      url: "https://leetcode.com/u/kaustav_bhowal/",
    },
    chess: {
      platform: "Chess.com",
      handle: "kaustav311",
      url: "https://www.chess.com/member/kaustav311",
      rapidRating: 1384,
      bestRapid: 1457,
    },
  },
  responsibilities: [
    {
      role: "Senior Coordinator, CP Module",
      org: "Coding Club, IIT Guwahati",
      period: "Jan. 2026 – Jan. 2027",
      summary:
        "Organize institute-wide competitive programming contests, author original algorithmic problem sets, and conduct training sessions for junior batches.",
    },
  ],
  extracurriculars: [
    {
      title: "Gold Medal — Inter-Hostel Group Dance",
      event: "Manthan, General Championship, IIT Guwahati",
      year: "2026",
      tag: "Cultural",
    },
    {
      title: "Silver Medal — Intra-Batch Football Tournament",
      event: "IIT Guwahati Sports",
      year: "2026",
      tag: "Sports",
    },
    {
      title: "Chess.com (@kaustav311) — Rapid & Tactics",
      event: "Chess.com · Peak Rapid 1457 · Tactics 1868",
      year: "Ongoing",
      tag: "Interests",
      url: "https://www.chess.com/member/kaustav311",
    },
  ],
  skills: [
    {
      group: "Programming & HDLs",
      items: ["C / C++", "Python", "Java", "Verilog", "Bare-Metal C"],
    },
    {
      group: "Algorithms & Competitive",
      items: [
        "Segment & Fenwick Trees",
        "Disjoint Set Union (DSU)",
        "Binary Lifting (LCA)",
        "Dijkstra / Bridges / SCC",
        "Bitmask, Tree & Digit DP",
        "Number Theory",
      ],
    },
    {
      group: "Optimization & Heuristics",
      items: [
        "Adaptive Large Neighbourhood Search (ALNS)",
        "Simulated Annealing",
        "Tabu Search",
        "A* Pathfinding",
        "Genetic Algorithms",
      ],
    },
    {
      group: "ML & Data Science",
      items: ["PyTorch", "TensorFlow", "Scikit-learn", "NumPy", "Pandas", "CNNs", "Feature Engineering"],
    },
    {
      group: "Web & Systems Tooling",
      items: ["Next.js / React", "Flask", "Django", "Docker", "Linux", "Git", "Bash", "Xilinx Vivado"],
    },
  ],
  projects: [
    {
      slug: "hardware-accelerated-battle-tanks",
      title: "Hardware-Accelerated Battle Tanks",
      period: "Oct. 2026",
      badge: ">70% CPU Reduction",
      category: "Hardware & Systems",
      stack: ["Verilog", "Xilinx Vivado", "RISC-V (RV32IM)", "Bare-Metal C", "Artix-7 FPGA"],
      summary:
        "Real-time retro arcade system synthesized on an Artix-7 FPGA featuring a custom 5-stage pipelined RV32IM RISC-V core, Custom-0 SIMD ISA extensions, and dedicated hardware physics/render accelerators.",
      highlights: [
        "Designed and synthesized a 5-stage pipelined RV32IM RISC-V CPU running bare-metal C firmware.",
        "Integrated Custom-0 ISA extensions (SIMD-style Q8/Q16 fixed-point arithmetic and parallel AABB bounding-box collision checks).",
        "Built dedicated hardware accelerators—autonomous destructible-wall writeback, 64-angle procedural barrel rendering, and a 128-byte UART telemetry FIFO—cutting CPU cycle load by over 70%.",
      ],
      metrics: [
        { label: "CPU Cycle Reduction", value: ">70%" },
        { label: "Pipeline Depth", value: "5 Stages" },
        { label: "Barrel Angles", value: "64 Hardware" },
        { label: "UART Telemetry", value: "128B FIFO" },
      ],
      githubUrl: "https://github.com/kaustavbhowal21",
      interactiveType: "fpga",
    },
    {
      slug: "mobility-optimization-heterogeneous-fleet",
      title: "Mobility Optimization via Heterogeneous Fleet",
      period: "2026",
      badge: "Kriti 2026 · 4th Place",
      category: "Optimization & C++",
      stack: ["C++", "ALNS", "Regret-k Insertion", "CVRP-PDTW", "Full-Stack Web"],
      summary:
        "Scalable corporate mobility optimization engine assigning employees to heterogeneous vehicles and generating feasible pickup/drop-off routes under real-world time-window constraints.",
      highlights: [
        "Implemented a custom Adaptive Large Neighbourhood Search (ALNS) metaheuristic with Regret-k insertion operators.",
        "Minimized a weighted cost-and-time objective function across Capacitated Vehicle Routing with Pickup, Delivery, and Time Windows (CVRP-PDTW).",
        "Paired the C++ optimization engine with a web-based interactive frontend interface.",
      ],
      metrics: [
        { label: "Competition Result", value: "4th Place" },
        { label: "Core Heuristic", value: "ALNS + Regret-k" },
        { label: "Formulation", value: "CVRP-PDTW" },
      ],
      githubUrl: "https://github.com/kaustavbhowal21",
      interactiveType: "alns",
    },
    {
      slug: "3-card-poker-bot",
      title: "3-Card Poker Bot",
      period: "Jan. 2026",
      badge: "Finance Club Project",
      category: "Quant & ML",
      stack: ["Python", "Game Theory", "Machine Learning", "Opponent Modeling"],
      summary:
        "Intelligent 3-Card Poker decision agent blending game-theoretic equilibrium baselines with online adaptive opponent modeling under uncertainty.",
      highlights: [
        "Built for the IITG Finance Club recruitment project to evaluate decision-making under imperfect information.",
        "Developed online opponent-modeling estimators to infer player aggression/fold frequencies and adjust bet sizing dynamically.",
        "Consistently outperformed static baseline heuristic policies across multi-agent simulated benchmarks.",
      ],
      metrics: [
        { label: "Domain", value: "Imperfect Info" },
        { label: "Adaptation", value: "Online ML" },
      ],
      githubUrl: "https://github.com/kaustavbhowal21",
    },
    {
      slug: "predictive-paradox",
      title: "Predictive Paradox",
      period: "Apr. 2026",
      badge: "IITG.ai Challenge",
      category: "Quant & ML",
      stack: ["Python", "Scikit-learn", "Feature Engineering", "Web App"],
      summary:
        "Production-style classical ML pipeline and interactive web interface forecasting short-term electricity demand from historical loads and weather telemetry.",
      highlights: [
        "Built end-to-end feature pipelines fusing temporal load lags, weather signals, and calendar harmonics.",
        "Strictly adhered to classical ML modeling constraints without deep-learning black boxes.",
      ],
      metrics: [
        { label: "Club", value: "IITG.ai" },
        { label: "Constraints", value: "Classical ML" },
      ],
      githubUrl: "https://github.com/kaustavbhowal21",
    },
    {
      slug: "hackathon-squad",
      title: "Hackathon Squad Solver",
      period: "May 2026",
      badge: "Even Sem Club Project",
      category: "Optimization & C++",
      stack: ["C++", "Heuristic Optimization", "Search Pruning"],
      summary:
        "High-speed heuristic and approximation solver selecting the maximum-scoring conflict-free squad from N skilled coders subject to M internal feuds.",
      highlights: [
        "Engineered rapid combination scoring and aggressive branch-and-bound pruning.",
        "Consistently delivered near-optimal conflict-free team subsets within a strict 5-minute execution ceiling.",
      ],
      metrics: [
        { label: "Time Budget", value: "5 Minutes" },
        { label: "Problem Class", value: "Max Independent Set" },
      ],
      githubUrl: "https://github.com/kaustavbhowal21",
    },
  ] satisfies ProjectItem[],
  achievements: [
    {
      title: "ICPC Regionalist 2026",
      detail:
        "Qualified for ICPC Asia Kanpur and Asia Amritapuri Onsite Regionals with team 'chal gaya toh theek' (IIT Guwahati), Rank 15 in Final Regional Selection Pool.",
      year: "2026",
      tier: "National / ICPC",
      location: "Kanpur & Amritapuri",
    },
    {
      title: "AMS Derive'26 — Rank 4 Nationally",
      detail:
        "Secured Rank 4 out of 2,500+ participants nationally in quantitative finance & problem-solving; Convergence Finals held on-site at IIT Bombay.",
      year: "2026",
      tier: "Quant & Systems",
      location: "IIT Bombay",
    },
    {
      title: "IICPC QuantFest Finalist 2026",
      detail:
        "Attended on-site Grand Finale in Chennai; Rank 49 / 600+ in Regionals Round and Rank 57 / 11,000+ in Prelims Round.",
      year: "2026",
      tier: "Quant & Systems",
      location: "Chennai",
    },
    {
      title: "AMS Ascent'26 — Top 133 Qualifier",
      detail:
        "Secured Rank 80 in Round 1 Standings of a national C++ performance & systems programming competition, advancing to Round 2.",
      year: "2026",
      tier: "Quant & Systems",
    },
    {
      title: "Codeforces Expert (Max 1781)",
      detail: "Competitive programmer competing under handle 'kaustavbhowal' across 47+ rated rounds.",
      year: "2026",
      tier: "National / ICPC",
    },
    {
      title: "JEE Advanced 2025 — All India Rank 695",
      detail: "Top 0.4% among engineering entrance qualifiers nationwide.",
      year: "2025",
      tier: "Olympiad & Entrance",
    },
    {
      title: "WBJEE 2025 — All India Rank 86",
      detail: "Top 100 state/national rank in West Bengal Joint Entrance Examination.",
      year: "2025",
      tier: "Olympiad & Entrance",
    },
    {
      title: "JEE Mains 2025 — 99.874 Percentile",
      detail: "Scored in the top 0.13% of over 1.2M candidates.",
      year: "2025",
      tier: "Olympiad & Entrance",
    },
    {
      title: "Regional Mathematics Olympiad (RMO) 2024 — State Topper",
      detail: "Scored 83/102 as State Topper and attended the INMO Training Camp at ISI Kolkata.",
      year: "2024",
      tier: "Olympiad & Entrance",
      location: "ISI Kolkata",
    },
  ] satisfies AchievementItem[],
};
