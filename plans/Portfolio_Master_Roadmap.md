# Kaustav Bhowal — Personal Portfolio Master Roadmap & Architecture

> **Status:** Planning Mode Blueprint (No workspace files modified)  
> **Subject:** Kaustav Bhowal — B.Tech. CSE, IIT Guwahati (2025–2029)  
> **Target Domain:** `https://kaustavbhowal.dev/`

---

## 1. Strategic Diagnosis & Starting Point

### What Exists Today
Your current repository (`d:\Under Graduate\kaustavbhowal21`) contains:
- A profile `README.md` highlighting your **C++ ALNS solver for CVRP-PDTW**, **Dynamic Programming** study, **Football**, and **1500 Chess.com Elo**.
- A `portfolio/` subdirectory configured with **Hugo** (`hugo-theme-stack`) where `home.md` embeds an external Gamma slide deck (`iframe`) and `education.md` / `first.md` are empty placeholders.

### Why Upgrading Beyond a Static Embed Matters
Your profile spans **five distinct, high-signal dimensions** that standard portfolio templates flatten into generic bullet lists:
1. **Low-Level Hardware & Systems:** Artix-7 FPGA 5-stage pipelined RISC-V CPU (`RV32IM`), Custom-0 ISA extensions, Verilog, bare-metal C (`>70%` cycle reduction).
2. **Algorithms, Optimization & Competitive Programming:** ICPC Regionalist 2026 (*chal gaya toh theek*), Codeforces Expert (`1762`), Custom C++ ALNS with Regret-$k$ insertion (Kriti 4th Place), Hackathon Squad heuristic pruning, Senior Coordinator of Coding Club CP Module.
3. **Quantitative Math & ML:** AMS Derive '26 Rank 4 / 2,500+ (IIT Bombay Finals), IICPC QuantFest Finalist (Chennai), RMO 2024 State Topper (`83/102`, ISI Kolkata INMO Camp), 3-Card Poker Bot, Predictive Paradox ML pipeline.
4. **Academic Excellence at IIT Guwahati:** CPI **9.71** (`9.51` Sem I, `9.90` Sem II), `AS` grades in *Elementary Graph Theory* (`CS1216H`) and *Introductory Electromagnetics* (`PH1210H`), `AA` across Data Structures, OOP, Digital Design, Probability & Random Processes, Calculus, and Quantum Mechanics.
5. **Human Storyteller & Multi-Dimensional Student:** Inter-Hostel Group Dance **Gold Medalist** (Manthan), Intra-Batch Football **Silver Medalist**, Chess (`1500`), traveler across Chennai/Mumbai/Kanpur/Amritapuri/Kolkata, and someone who wants to publish **blogs, photo journals, opinions, and vlogs**.

### Immediate Privacy & Security Checklist (Phase 0)
Before publishing anything derived from your PDFs:
- **Scrub personal phone numbers & exact roll numbers** from public JSON/HTML unless strictly desired (`+91-8240788700` and Roll No. `250101050` should **not** appear raw on a public web page; keep `k.bhowal@iitg.ac.in` obfuscated or behind a clean contact action / Cloudflare Turnstile form).
- **Do not upload the raw Provisional Grade Card PDF** verbatim; instead, render structured, curated transcript data (courses, credits, grades, reflections) from a clean schema.
- **Strip sensitive EXIF GPS coordinates** from casual hostel/home photos before upload, keeping only city/landmark level tags (e.g., *IIT Guwahati*, *IIT Bombay*, *Chennai*) for your travel/vlog map.

---

## 2. Complete Information Architecture (IA) & Page Map

```text
kaustavbhowal.dev
├── /                       → Kinetic Hero, "Now" Status, Live CF/GitHub Pulse, Selected Work, Latest Media
├── /work                   → Filterable Engineering Lab (FPGA, C++/OR, Quant/ML) + Interactive Demos
│   └── /work/[slug]        → Architecture Breakdown, Benchmarks, Embedded Simulators, Repo Links
├── /writing                → Unified Writing Hub (Technical Blogs + Opinions + Micro-Journals)
│   ├── /writing/[slug]     → MDX Long-form with KaTeX, Code Diffs, Tufte Margin Notes, Giscus Comments
│   └── /journals           → Chronological Short-Form Logbook / "Now" Changelog & Raw Thoughts
├── /media                  → Photo Essays & Vlog Cinema Hub
│   ├── /media/vlogs        → Custom Theater Player, Chapters, Transcripts, Companion Notes
│   └── /media/photos       → Masonry/Editorial Galleries, Lightbox, Location & Gear Metadata
├── /academics              → IIT Guwahati B.Tech (2025–2029) & Exam Timeline
│   ├── Interactive Sem I–VIII Course Matrix (Grades, Credits, Course Notes & Projects)
│   └── Competitive & Scholastic Milestones (ICPC, QuantFest, Derive, JEE, RMO, Schooling)
├── /atlas                  → Interactive Travel & Contest Pin Atlas (Optional Signature Page)
├── /resume                 → Live Printable / PDF-Ready View Auto-Generated from Single Profile JSON
└── /rss.xml                → Auto-generated RSS feed for Blogs + Journals + Vlogs
```

### Key Personalized Content Modules

1. **"Currently Working On" Live Status Header / Module**
   - Driven by a single lightweight `src/data/now.json` (or GitHub Gist) so updating takes 10 seconds:
     - *Building:* C++ ALNS Metaheuristic for CVRP-PDTW
     - *Learning:* Dynamic Programming & Systems Architecture
     - *Mentoring:* Coding Club CP Module (IIT Guwahati)
     - *Playing:* Football & Chess (`1500` Elo live badge)
2. **Education & IIT Guwahati B.Tech Showcase (`/academics`)**
   - College spotlight card explaining your **B.Tech. Major in Computer Science & Engineering at IIT Guwahati** (Admitted July 2025, 8 Semesters / 4 Years).
   - Interactive **Semester Tracker** displaying:
     - **Sem I (Monsoon 2025–26, SPI 9.51):** `CS1113` (`AA`), `CS1114L` (`AA`), `CS1115` Discrete Math (`AB`), `CS1116H` Intro Computer Systems (`AB`), `EE1101H` (`AA`), `EE1105H` (`BB`), `EE1109L` (`AB`), `MA1301H` (`AA`), `MA1501H` (`AA`).
     - **Sem II (Winter 2025–26, SPI 9.90, CPI 9.71):** `CS1213` Data Structures (`AA`), `CS1214` OOP & Data Str (`AA`), `CS1215` Digital Design (`AA`), `CS1216H` Elementary Graph Theory (`AS`), `MA1252` Probability & Random Processes (`AA`), `MA1401` Linear Algebra (`AB`), `PH1210H` Electromagnetics (`AS`), `PH1410H` Quantum Mechanics (`AA`), `SA1206` Football (`PP`).
   - Clicking any course opens a sleek drawer/modal with *"What I built from this course"* (e.g., `CS1215 Digital Design` → *Hardware-Accelerated Battle Tanks FPGA*; `CS1216H Graph Theory` → *ALNS Mobility & Hackathon Squad*) and downloadable study/cheat-sheet notes.
   - **Positions & Campus Life Section:** Senior Coordinator (CP Module, Coding Club, Jan 2026–Jan 2027), Manthan Inter-Hostel Group Dance Gold Medal, Intra-Batch Football Silver Medal.

---

## 3. Recommended Tech Stack & Trade-offs

Because you want **blogs + photos + vlogs + smooth animations + Light/Dark modes + live GitHub/Codeforces APIs + interactive technical showcases**, here are the three best stacks ranked:

### Option A (Best Overall Balance of Speed, Motion, & Media): **Next.js (App Router) + TypeScript + Tailwind CSS v4 + Motion**
- **Core:** Next.js 15/16 (App Router), React 19, TypeScript, Tailwind CSS v4.
- **Content Engine:** **Velite** or **Contentlayer2** + **MDX** (local Markdown/MDX files with KaTeX math, `rehype-pretty-code` / Shiki syntax highlighting, typed frontmatter for blogs, journals, vlogs, and photo albums).
- **Visual Authoring (Optional):** **Keystatic** (runs inside `/keystatic` locally or via GitHub OAuth so you can write posts, upload photos, and edit tags through a clean Notion-like UI while saving directly as Git commits!).
- **Animation Stack:** `motion/react` (shared layout animations, spring drawers, scroll reveals) + native **View Transitions API** + optional **Lenis** for silky scroll physics.
- **Media Storage:** **Cloudflare R2** (zero egress fees!) for high-res photos & MP4/HLS vlog files, or **Mux / Cloudflare Stream** for instant adaptive 4K/1080p video streaming without buffering.
- **Live Integrations:** Server Components + Incremental Static Regeneration (`revalidate: 3600`) hitting GitHub GraphQL API, Codeforces REST API, and Chess.com Public API (zero client-side CORS headaches, zero exposed API secrets).
- **Hosting:** Vercel or Cloudflare Workers/Pages (free tier covers massive traffic).

### Option B (Fastest Content-First Alternative): **Astro 5 + React/Svelte Islands + Tailwind CSS v4**
- **Best if:** Your #1 priority is sub-100ms blog/journal/photo loading with native browser **View Transitions (`<ClientRouter />`)** and minimal JavaScript payload, while dropping React/Canvas islands only onto interactive sections (like an ALNS visualizer or Codeforces chart).
- **Caveat:** Complex persistent cross-route UI (like a floating persistent vlog mini-player or `Cmd+K` workspace window state) is slightly simpler in Next.js/React, though Astro's `transition:persist` handles audio/video bars nicely too.

### Option C (Stay on Hugo in `portfolio/`): **Not Recommended for "Crazy" Interactive Goals**
- Your existing `portfolio/` uses Hugo + `hugo-theme-stack`. Hugo builds static Markdown blazingly fast, **but** building live Codeforces/GitHub dashboards, interactive WASM/Canvas routing demos, `Cmd+K` search modals, smooth spring motion, and rich vlog chapter players inside Go templates becomes painful fast.
- **Recommendation:** Archive or replace `portfolio/` with **Option A (Next.js)** or **Option B (Astro)** once you pick one of the 5 themes.

---

## 4. Architecture for Smooth Light/Dark Mode & Animations

### 1. Zero-Flash Dual Theme System (`Light` ↔ `Dark` + `System`)
- **Semantic Token Architecture:** Never hardcode hex values in components. Define `--bg-canvas`, `--bg-surface`, `--bg-elevated`, `--border-subtle`, `--text-primary`, `--text-muted`, `--accent-primary`, `--accent-secondary` in CSS using modern `light-dark()` / `[data-theme="dark"]` variables.
- **FOUC Prevention:** Inject a tiny synchronous `<script>` in `<head>` before first paint that reads `localStorage.theme` (or `window.matchMedia('(prefers-color-scheme: dark)')`) and sets `document.documentElement.dataset.theme` + `style.colorScheme` immediately.
- **Signature Theme Toggle Transition:** Wrap theme switches in `document.startViewTransition()` with a circular CSS `clip-path` radial wipe expanding smoothly from the exact `(x, y)` coordinates of the theme toggle button (with a standard cross-fade fallback for browsers without support and instant switch for `prefers-reduced-motion: reduce`).

### 2. Animation & Smoothness Principles
- **GPU-Only Compositing:** Animate `transform`, `opacity`, and `clip-path`—never `width`, `height`, `top`, or `left`—so animations hold a locked 60/120fps on laptops and phones.
- **Purposeful Motion Categories:**
  - *Navigation & Shared Elements:* Clicking a project or vlog card morphs its thumbnail seamlessly into the page hero (`layoutId` or `view-transition-name`).
  - *Scroll Choreography:* Use CSS Scroll-Driven Animations (`animation-timeline: view()`) or lightweight IntersectionObserver triggers for subtle upward reveals (`12px` translate + fade) and parallax depth on photo essays.
  - *Tactile Micro-Interactions:* Magnetic hover pull on primary CTAs, spring-physics category filter indicator pills, interactive cursor-follow thumbnails on list items.
  - *Reduced Motion Respect:* Wrap all custom springs and parallax in `@media (prefers-reduced-motion: no-preference)`.

---

## 5. Content & Media Publishing Workflows (Blogs, Pictures, Vlogs, Journals)

| Content Type | Authoring Source | Media Hosting | Interactive Enhancements |
| :--- | :--- | :--- | :--- |
| **Technical Blogs & Opinions** | MDX files (`content/blogs/*.mdx`) via VS Code or Keystatic UI | Inline images on R2 / `public/` | KaTeX math (`$O(N \log N)$`), interactive algorithm steppers, Shiki code blocks with copy/line-highlight, Tufte-style margin sidenotes, estimated read time |
| **Daily / Weekly Journals** | Lightweight Markdown (`content/journals/*.md`) or structured JSON entries | Optional snapshot image | Mood/location tag (e.g., *Lohit/IITG*, *02:30 AM*), quick filter by tag (`#cp`, `#thoughts`, `#college`, `#football`) |
| **Photo Essays & Gallery** | Album folders with `meta.yaml` + image files | Cloudflare R2 + `next/image` / Sharp WebP/AVIF pipeline | Auto-extracted camera/lens/date tags (GPS stripped!), masonry & cinema horizontal filmstrip views, keyboard-navigable Lightbox (`←` / `→` / `Esc`) |
| **Vlogs & Video Stories** | MDX metadata + video asset ID (`content/vlogs/*.mdx`) | **Mux** or **Cloudflare Stream** (or R2 + HLS) with YouTube fallback | Custom sleek player (no ugly YouTube chrome), clickable timestamp chapters (`02:14 Entering IIT Bombay`), synced text summary/transcript, companion photos |

---

## 6. Live API & Profile Integrations

| Platform | Integration Strategy | Data Displayed |
| :--- | :--- | :--- |
| **GitHub** (`kaustavbhowal21`) | GitHub GraphQL API via cached Server Route (`revalidate = 3600`) | Live contribution heatmap, pinned repo stars/forks/languages, latest commits feed (`Battle Tanks`, `ALNS`, `Hackathon Squad`) |
| **Codeforces** (`kaustavbhowal`) | Official Codeforces REST API (`user.info`, `user.rating`, `user.status`) cached 1h | Live current/max rating (`1762 Expert`), interactive SVG/Canvas rating trajectory chart, problem tag distribution (`DP`, `Graphs`, `Number Theory`), latest AC solves |
| **LinkedIn** (`kaustav-bhowal-195010370`) | Verified static + manually synced TS/JSON (`linkedin.ts`) + direct `/recent-activity/all/` & embed URNs | LinkedIn restricts unauthenticated scraping (`HTTP 999`); use a rich verified profile bio card, direct activity feed links, and official post embeds |
| **Extra: Chess.com** | Chess.com PubAPI (`stats`) | Live Rapid/Blitz Elo (`~1500`) |

---

## 7. "Crazy" Signature Ideas & Feature Brainstorm

Pick your favorite 4–6 of these to avoid feature bloat while making the site unforgettable:

1. **In-Browser C++ ALNS Visualizer (WASM or TS Port):** Let visitors click/drag pickup & delivery nodes on a canvas and watch your **Regret-$k$ Adaptive Large Neighbourhood Search** route vehicles in real time with live objective cost decay!
2. **Artix-7 FPGA / RISC-V Pipeline Stepper + Gameplay Clip:** An interactive 5-stage pipeline (`IF → ID → EX → MEM → WB`) showing how your Custom-0 SIMD Q8/Q16 instructions cut CPU cycles by `>70%` in *Hardware-Accelerated Battle Tanks*, paired with an embedded video capture of the game running on VGA/UART!
3. **Playable 3-Card Poker Bot Mini-Game:** Host a lightweight ONNX / Python FastAPI / JS port of your Finance Club Poker agent so recruiters or friends can play 5 hands against your opponent-modeling AI right inside the browser.
4. **IIT Guwahati & Competition Journey Atlas:** Interactive SVG/coordinate travel pin explorer covering *IIT Guwahati*, *Kolkata (RMO / ISI INMO Camp)*, *Chennai (IICPC QuantFest)*, *IIT Bombay (AMS Derive)*, and *Kanpur / Amritapuri (ICPC)*—each pin opening photos, vlogs, and journal entries from that trip!
5. **"Recruiter Brief vs. Full Story" Mode Toggle:** A clean 1-click pill at the top:
   - *Brief Mode:* Condenses the page into a laser-sharp 60-second engineering & quant dossier (CPI 9.71, ICPC, FPGA, ALNS, Codeforces, Resume PDF).
   - *Story Mode:* Unlocks your vlogs, photo essays, Manthan dance Gold Medal clips, football highlights, opinions, and personal journals.
6. **Interactive Transcript Matrix:** Visually map your IITG Semesters I–VIII with hoverable course pills (`CS1216H AS`, `CS1215 AA`, `MA1252 AA`) linking directly to projects, study notes, and blog reflections.
7. **Global `Cmd + K` Omni-Palette:** Instant fuzzy search across every project, blog paragraph, vlog chapter, photo tag, and course—plus quick actions (`Copy Email`, `Toggle Theme`, `Download Resume`, `Jump to GitHub`).
8. **Dynamic OG Image Generator:** Every time you share a blog post or vlog URL on LinkedIn/X/WhatsApp, an edge function (`/api/og`) automatically generates a sharp custom preview card with your post title, reading time, and theme aesthetic.
9. **Tufte Margin Notes & Interactive Proof Toggles for Math/CP Blogs:** When writing about Dynamic Programming or Number Theory, let readers click `"Show Proof"` or `"Step Through DP State"` inline without cluttering the prose.
10. **Persistent Mini-Player for Vlogs / Focus Audio:** If someone starts watching or listening to a vlog commentary and clicks over to browse your photos or blogs, dock a sleek frosted mini-player in the bottom corner.
11. **Live "Coffee / Contest" Easter Egg Console:** Pressing `` ` `` or clicking a subtle terminal icon reveals raw telemetry (`whoami`, `cat achievements.json`, `chess-rating`, `cf-streak`).
12. **Zero-Friction Obsidian-to-Blog Pipeline:** Write blogs/journals in Obsidian on your laptop, tag `#publish`, and push via a tiny Git sync script directly to your portfolio repo.

---

## 8. The 5 Theme Concepts (See Individual README Artifacts + Mockups)

I have created **5 complete, standalone Theme READMEs** and **visual UI mockups** inside your artifacts folder so you can compare them side-by-side:

1. **Theme 1 — `Silicon & Logic`**: Hardware Oscilloscope (Dark) & Blueprint Schematic (Light) inspired by your RISC-V FPGA Battle Tanks project.
2. **Theme 2 — `Editorial Bento Chronicle`**: Swiss-Grid Kinetic Magazine & Living Digital Garden (`Warm Newsprint` Light / `Midnight Folio` Dark).
3. **Theme 3 — `Command Palette OS` (`kaustavOS`)**: Tactile Glassmorphic Developer Workspace & Window Manager (`Obsidian Studio` Dark / `Porcelain Glass` Light).
4. **Theme 4 — `Spatial Observatory & Knowledge Graph`**: Interactive Bezier Node-Graph & Contest Travel Storyteller (`Deep Space Cartography` Dark / `Topographic Atlas` Light).
5. **Theme 5 — `Kinetic Ink & Film Reel`**: Awwwards-Style Bold Motion Studio & Creator-Engineer Showcase (`Gallery Daylight` Light / `Cinema Grade` Dark).

---

## 9. 6-Phase Execution Roadmap

### Phase 0: Decisions, Repo Prep & Privacy Scrub (Day 1)
- Choose **1 Theme** (or hybridize two—e.g., Theme 2's Bento Journal + Theme 1's FPGA/Telemetry blocks).
- Choose Stack (**Next.js 15/16 + Motion** vs **Astro 5**).
- Decide repo strategy: Archive current Hugo `portfolio/` to a branch (e.g., `archive/hugo-v1`) and initialize the new site cleanly.
- Create master `src/data/profile.json` containing scrubbed resume/transcript data (no raw phone number).

### Phase 1: Design Tokens, Layout Shell & Light/Dark Engine (Days 2–3)
- Configure Tailwind CSS v4 + custom typography (`next/font` or local WOFF2 fonts).
- Implement zero-FOUC Light/Dark/System theme provider + radial `startViewTransition` switch.
- Build responsive header/nav, footer with social connections, and global `Cmd+K` modal skeleton.

### Phase 2: Core Showcase — Projects, Academics & Achievements (Days 4–7)
- Build `/work` & `/work/[slug]` MDX templates for all 5 projects (`Battle Tanks FPGA`, `ALNS Mobility`, `3-Card Poker Bot`, `Predictive Paradox`, `Hackathon Squad`).
- Build `/academics` with IIT Guwahati B.Tech Sem I & II interactive course matrix, CPI/SPI cards, competitive badges (`ICPC`, `QuantFest`, `Derive`, `Ascent`, `RMO`, `JEE`), and campus POR/extra-curriculars.
- Add live printable `/resume` route.

### Phase 3: Writing & Journals Engine (Days 8–10)
- Set up `/writing` (Blogs & Opinions) with KaTeX, Shiki code highlighting, TOC, reading time, and `/journals` (short-form timeline).
- Optionally wire **Keystatic** admin UI at `/keystatic` + **Giscus** (GitHub Discussions) comments + `/rss.xml`.

### Phase 4: Pictures & Vlogs Hub (Days 11–14)
- Provision **Cloudflare R2** (images + clips) and/or **Mux / Cloudflare Stream** (vlogs).
- Build `/media/photos` (masonry/filmstrip layout, EXIF badge reader, full-screen Lightbox) and `/media/vlogs` (custom video theater player with chapter markers + transcripts).
- Optional: Build `/atlas` interactive pin explorer linking trips & campus spots to photos/vlogs.

### Phase 5: Live Telemetry & Interactive Labs (Days 15–18)
- Wire cached server fetchers for **GitHub** (`kaustavbhowal21`), **Codeforces** (`kaustavbhowal`), and **Chess.com**.
- Build 1–2 flagship interactive browser demos (e.g., ALNS Route Visualizer canvas and/or 5-Stage RISC-V Pipeline Stepper).

### Phase 6: Motion Polish, Performance & Launch (Days 19–21)
- Tune spring transitions, scroll-driven animations, `prefers-reduced-motion` fallbacks, and dynamic `/api/og` social share images.
- Verify Lighthouse scores (`>= 95` across Performance, Accessibility, Best Practices, SEO) in both Light & Dark modes across mobile & desktop.
- Point `https://kaustavbhowal.dev/` DNS and launch!
