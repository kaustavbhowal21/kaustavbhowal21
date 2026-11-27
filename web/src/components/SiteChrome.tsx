"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, Briefcase, BookOpen, ArrowUpRight, Menu } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { GraphConstellationBackground } from "./GraphConstellationBackground";
import { useAudience } from "./AudienceContext";
import { profile } from "@/data/profile";
import { vlogs } from "@/data/media";

interface SearchBlogItem {
  slug: string;
  title: string;
  category: string;
}

interface SiteChromeProps {
  children: React.ReactNode;
  blogs: SearchBlogItem[];
  journalsCount: number;
}

const NAV_LINKS = [
  { href: "/", label: "Overview" },
  { href: "/cp", label: "CP" },
  { href: "/work", label: "Work" },
  { href: "/writing", label: "Writing" },
  { href: "/media", label: "Media" },
  { href: "/academics", label: "Academics" },
  { href: "/atlas", label: "Atlas" },
];

export function SiteChrome({ children, blogs, journalsCount }: SiteChromeProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { mode, toggleMode } = useAudience();

  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const lastWideHeaderWidthRef = useRef<number>(0);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [isWide, setIsWide] = useState(true);

  const syncHeaderLayout = useCallback((forceMeasure = false) => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    const currentWidth = header.clientWidth;
    const currentlyWide = header.classList.contains("is-wide");

    // Avoid thrashing while collapsed unless viewport grew past last wide threshold or forced
    if (!forceMeasure && !currentlyWide && currentWidth <= lastWideHeaderWidthRef.current) {
      return;
    }

    const wasOpen = !currentlyWide && menu.matches(":popover-open");
    header.classList.add("is-measuring", "is-wide");
    menu.removeAttribute("popover");

    const fitsInline = inner.scrollWidth <= inner.clientWidth + 1;

    if (fitsInline) {
      lastWideHeaderWidthRef.current = currentWidth;
      setIsWide(true);
    } else {
      header.classList.remove("is-wide");
      menu.setAttribute("popover", "auto");
      setIsWide(false);
      if (wasOpen && typeof menu.showPopover === "function") {
        try {
          menu.showPopover();
        } catch {
          // Ignore if already visible or detached
        }
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove("is-measuring");
    });
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    const menu = menuRef.current;
    if (!header || !menu) return;

    syncHeaderLayout(true);

    const ro = new ResizeObserver(() => {
      syncHeaderLayout(false);
    });
    ro.observe(header);
    ro.observe(menu);

    return () => ro.disconnect();
  }, [syncHeaderLayout]);

  const searchEntries = useMemo(() => {
    return [
      ...profile.projects.map((p) => ({
        title: p.title,
        subtitle: `${p.category} · ${p.badge ?? p.period}`,
        href: `/work#${p.slug}`,
        type: "Project",
      })),
      ...blogs.map((b) => ({
        title: b.title,
        subtitle: b.category,
        href: `/writing/${b.slug}`,
        type: "Blog",
      })),
      ...vlogs.map((v) => ({
        title: v.title,
        subtitle: `${v.number} · ${v.duration} · ${v.location}`,
        href: "/media",
        type: "Vlog",
      })),
      {
        title: `Journals & Micro-Notes (${journalsCount} entries)`,
        subtitle: "Dated reflections, CP notes & opinions",
        href: "/writing#journals",
        type: "Journal",
      },
      {
        title: "IIT Guwahati B.Tech. CSE Transcript Matrix (CPI 9.71)",
        subtitle: "Sem I (9.51), Sem II (9.90), ICPC, QuantFest, Derive, RMO",
        href: "/academics",
        type: "Academics",
      },
      {
        title: "Competitive Programming & Live Analytics (CF + LeetCode)",
        subtitle: "Codeforces rating graph, tags pie chart, contests, ICPC & CodeFest 2027 prep",
        href: "/cp",
        type: "CP",
      },
      {
        title: "Printable Resume View",
        subtitle: "Clean print-ready summary",
        href: "/resume",
        type: "Resume",
      },
    ];
  }, [blogs, journalsCount]);

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchEntries;
    return searchEntries.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q)
    );
  }, [query, searchEntries]);

  const openPalette = () => {
    setQuery("");
    dialogRef.current?.showModal();
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialogRef.current?.open) {
          dialogRef.current.close();
        } else {
          openPalette();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Fallback light-dismiss when native closedby="any" is unavailable
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close();
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const closePopoverIfNarrow = () => {
    const menu = menuRef.current;
    if (!isWide && menu && typeof menu.hidePopover === "function") {
      try {
        menu.hidePopover();
      } catch {
        // Ignore if already hidden
      }
    }
  };

  return (
    <>
      <GraphConstellationBackground />
      <div className="relative z-10 min-h-screen flex flex-col">
      <header
        ref={headerRef}
        className="site-header is-wide no-print sticky top-0 z-40 border-b"
        style={{
          borderColor: "var(--folio-border)",
          backgroundColor: "var(--folio-bg)",
        }}
      >
        <div ref={innerRef} className="header-inner max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <Link
            href="/"
            className="inline-flex items-baseline gap-2 font-serif-display text-xl sm:text-2xl font-normal tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4"
            style={{ color: "var(--folio-text)" }}
          >
            <span>Kaustav Bhowal</span>
            <span className="text-xs font-mono-code" style={{ color: "var(--folio-accent)" }}>
              &rsquo;26
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="site-nav flex items-center">
            <ul id="site-menu" ref={menuRef} className="site-menu">
              {NAV_LINKS.map((link) => {
                const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      onClick={closePopoverIfNarrow}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleMode}
              title="Switch between Full Story Mode and Recruiter Brief"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors"
              style={{
                backgroundColor: mode === "brief" ? "var(--folio-navy-soft)" : "var(--folio-surface)",
                borderColor: mode === "brief" ? "var(--folio-navy)" : "var(--folio-border)",
                color: mode === "brief" ? "var(--folio-navy)" : "var(--folio-text)",
              }}
            >
              {mode === "brief" ? (
                <>
                  <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Brief</span>
                </>
              ) : (
                <>
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Story</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={openPalette}
              aria-label="Open command search (Ctrl or Cmd + K)"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-mono-code cursor-pointer"
              style={{
                backgroundColor: "var(--folio-surface)",
                borderColor: "var(--folio-border)",
                color: "var(--folio-muted)",
              }}
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">&#8984;K</span>
            </button>

            <ThemeToggle />

            <button
              type="button"
              popoverTarget="site-menu"
              popoverTargetAction="toggle"
              aria-controls="site-menu"
              className="menu-button inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: "var(--folio-surface)",
                borderColor: "var(--folio-border)",
                color: "var(--folio-text)",
              }}
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        {children}
      </main>

      <footer
        className="no-print border-t mt-12"
        style={{
          borderColor: "var(--folio-border)",
          backgroundColor: "var(--folio-surface-alt)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="font-serif-display text-lg" style={{ color: "var(--folio-text)" }}>
              Kaustav Bhowal
            </div>
            <p className="text-xs" style={{ color: "var(--folio-muted)" }}>
              B.Tech. Computer Science &amp; Engineering · Indian Institute of Technology, Guwahati (2025–2029)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium">
            <a
              href={profile.socials.github.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
              style={{ color: "var(--folio-text)" }}
            >
              GitHub <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={profile.socials.codeforces.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
              style={{ color: "var(--folio-text)" }}
            >
              Codeforces (@{profile.socials.codeforces.handle}) <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={profile.socials.leetcode.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
              style={{ color: "var(--folio-text)" }}
            >
              LeetCode (@{profile.socials.leetcode.handle}) <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={profile.socials.linkedin.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
              style={{ color: "var(--folio-text)" }}
            >
              LinkedIn <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={profile.socials.chess.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
              style={{ color: "var(--folio-text)" }}
            >
              Chess.com (@{profile.socials.chess.handle}) <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="hover:underline"
              style={{ color: "var(--folio-accent)" }}
            >
              {profile.email}
            </a>
            <Link href="/resume" className="hover:underline" style={{ color: "var(--folio-muted)" }}>
              Resume
            </Link>
            <Link href="/rss.xml" className="hover:underline" style={{ color: "var(--folio-muted)" }}>
              RSS
            </Link>
          </div>
        </div>
      </footer>

      {/* Native accessible Command Search Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="cmdk-heading"
        {...({ closedby: "any" } as Record<string, string>)}
        className="rounded-2xl border p-0 shadow-2xl w-[calc(100%-2rem)] max-w-xl m-auto"
        style={{
          backgroundColor: "var(--folio-surface)",
          color: "var(--folio-text)",
          borderColor: "var(--folio-border)",
        }}
      >
        <div
          className="px-4 py-3 border-b flex items-center justify-between gap-3"
          style={{ borderColor: "var(--folio-border)" }}
        >
          <h2 id="cmdk-heading" className="text-sm font-semibold">
            Quick Jump across Portfolio
          </h2>
          <form method="dialog">
            <button
              type="submit"
              className="px-2.5 py-1 rounded-md border text-xs font-mono-code cursor-pointer"
              style={{
                borderColor: "var(--folio-border)",
                backgroundColor: "var(--folio-surface-alt)",
                color: "var(--folio-muted)",
              }}
            >
              Esc
            </button>
          </form>
        </div>

        <div className="p-4 space-y-3">
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search FPGA, ALNS, Codeforces, IITG courses, blogs, vlogs..."
            aria-label="Search portfolio"
            className="w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-2"
            style={{
              backgroundColor: "var(--folio-bg)",
              borderColor: "var(--folio-border)",
              color: "var(--folio-text)",
            }}
          />

          <div className="max-h-72 overflow-y-auto space-y-1.5">
            {filteredEntries.length === 0 ? (
              <p className="text-xs py-4 text-center" style={{ color: "var(--folio-muted)" }}>
                No matching projects, posts, or modules found.
              </p>
            ) : (
              filteredEntries.map((item) => (
                <button
                  key={`${item.type}-${item.title}`}
                  type="button"
                  onClick={() => {
                    dialogRef.current?.close();
                    router.push(item.href);
                  }}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl border border-transparent hover:border-[var(--folio-border)] transition-colors flex items-center justify-between gap-3 cursor-pointer"
                  style={{ backgroundColor: "var(--folio-surface-alt)" }}
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate" style={{ color: "var(--folio-text)" }}>
                      {item.title}
                    </div>
                    <div className="text-xs truncate" style={{ color: "var(--folio-muted)" }}>
                      {item.subtitle}
                    </div>
                  </div>
                  <span
                    className="shrink-0 px-2 py-0.5 rounded-md text-xs font-mono-code"
                    style={{
                      backgroundColor: "var(--folio-accent-soft)",
                      color: "var(--folio-accent)",
                    }}
                  >
                    {item.type}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      </dialog>
    </div>
    </>
  );
}
