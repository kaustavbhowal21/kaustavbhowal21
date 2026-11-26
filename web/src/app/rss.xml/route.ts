import { getAllBlogs, getAllJournals } from "@/lib/content";

export const dynamic = "force-static";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const blogs = getAllBlogs();
  const journals = getAllJournals();
  const baseUrl = "https://kaustavbhowal.dev";

  const blogItems = blogs
    .map(
      (b) => `
    <item>
      <title>${escapeXml(b.title)}</title>
      <link>${baseUrl}/writing/${b.slug}</link>
      <guid>${baseUrl}/writing/${b.slug}</guid>
      <pubDate>${new Date(b.date || "2026-11-01").toUTCString()}</pubDate>
      <description>${escapeXml(b.summary)}</description>
    </item>`
    )
    .join("");

  const journalItems = journals
    .map(
      (j) => `
    <item>
      <title>${escapeXml(`Journal (${j.date} · ${j.location})`)}</title>
      <link>${baseUrl}/writing#journals</link>
      <guid>${baseUrl}/writing#${j.slug}</guid>
      <pubDate>${new Date(j.date || "2026-11-01").toUTCString()}</pubDate>
      <description>${escapeXml(j.content)}</description>
    </item>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>Kaustav Bhowal — Blogs &amp; Journals</title>
    <link>${baseUrl}</link>
    <description>Systems, algorithms, quant experiences, opinions, and journals from IIT Guwahati.</description>
    ${blogItems}
    ${journalItems}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
