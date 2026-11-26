import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";
import { AudienceProvider } from "@/components/AudienceContext";
import { SiteChrome } from "@/components/SiteChrome";
import { getAllBlogs, getAllJournals } from "@/lib/content";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kaustav Bhowal — Systems, Algorithms & Stories",
    template: "%s · Kaustav Bhowal",
  },
  description:
    "B.Tech. Computer Science & Engineering at IIT Guwahati (CPI 9.71). ICPC Regionalist 2026, Codeforces Expert, FPGA/RISC-V & C++ Optimization builder, blogs, photos, and vlogs.",
  metadataBase: new URL("https://kaustavbhowal.dev"),
  alternates: {
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const blogs = getAllBlogs().map((b) => ({
    slug: b.slug,
    title: b.title,
    category: b.category,
  }));
  const journalsCount = getAllJournals().length;

  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var s=localStorage.getItem("color-scheme");if(s==="light"||s==="dark"){document.querySelector('meta[name="color-scheme"]').setAttribute("content",s);}}catch(e){}`,
          }}
        />
      </head>
      <body className="antialiased selection:bg-[var(--folio-accent-soft)] selection:text-[var(--folio-accent)]">
        <AudienceProvider>
          <SiteChrome blogs={blogs} journalsCount={journalsCount}>
            {children}
          </SiteChrome>
        </AudienceProvider>
      </body>
    </html>
  );
}
