export interface LinkedInPostEmbed {
  id: string;
  title: string;
  date: string;
  postUrl: string;
  /** Official LinkedIn post embed URL (e.g. https://www.linkedin.com/embed/feed/update/urn:li:share:...) */
  embedSrc?: string;
  excerpt: string;
}

export const linkedinProfile = {
  handle: "kaustav-bhowal-195010370",
  profileUrl: "https://www.linkedin.com/in/kaustav-bhowal-195010370/",
  postsFeedUrl: "https://www.linkedin.com/in/kaustav-bhowal-195010370/recent-activity/all/",
  articlesFeedUrl: "https://www.linkedin.com/in/kaustav-bhowal-195010370/recent-activity/articles/",
  headline:
    "B.Tech. CSE @ IIT Guwahati (CPI 9.71) | ICPC Regionalist '26 | Codeforces Expert (1762) | FPGA & RISC-V, C++ Optimization & Quant ML",
  about:
    "Computer Science and Engineering undergraduate at IIT Guwahati (2025–2029, CPI 9.71) passionate about hardware-software co-design (Verilog / Artix-7 FPGA / RISC-V), competitive programming (ICPC Regionalist 2026, Codeforces Expert 1762, Senior Coordinator of Coding Club CP Module), combinatorial optimization (C++ ALNS), and quantitative problem-solving (AMS Derive Rank 4, IICPC QuantFest Finalist, RMO State Topper).",
  /**
   * LinkedIn returns HTTP 999 for unauthenticated server scraping, so specific posts
   * can be pinned here using LinkedIn's official "Embed this post" src URL or post link.
   */
  featuredPosts: [] as LinkedInPostEmbed[],
};
