# Theme 1: `Silicon & Logic` — Hardware Telemetry & Blueprint Portfolio

![Silicon and Logic UI Mockup](C:/Users/kaust/.gemini/antigravity/brain/4c3a924b-8458-4350-85ff-62d1b8366c72/theme_1_silicon_logic_1795728055811.jpg)

*(Visual Concept Render — Note: Mockup illustrates visual layout; final implementation uses your exact admission span `2025–2029`.)*

---

## 1. Concept & Identity
**`Silicon & Logic`** fuses **hardware engineering precision** with **high-craft modern web storytelling**. Inspired directly by your *Hardware-Accelerated Battle Tanks* project on an **Artix-7 FPGA (`RV32IM` + Custom-0 SIMD ISA)** and your systems coursework at **IIT Guwahati (`CS1116H`, `CS1215`)**, this theme turns your portfolio into a calm, ultra-crisp engineering instrument panel that still feels deeply personal when reading your blogs, photo essays, and vlogs.

- **Best For:** HFT / Quant Systems teams, hardware/embedded recruiters, ICPC peers, and technical readers who respect surgical clarity.
- **Core Vibe:** Precision oscilloscope + architectural schematic drafting table.

---

## 2. Dual-Mode Color System & Typography

| Design Token | Dark Mode (`Lab Oscilloscope`) | Light Mode (`Schematic Blueprint`) | Role |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#0A0D12` | `#F7F6F2` | Main viewport with faint 24px technical dot/trace grid |
| `--bg-surface` | `#11161F` | `#FFFFFF` | Bento cards, blog containers, video frames |
| `--border-hairline` | `#1E293B` | `#CBD5E1` | Crisp 1px blueprint dividers & schematic corners |
| `--text-primary` | `#F1F5F9` | `#0F172A` | Headings & primary prose |
| `--text-muted` | `#94A3B8` | `#475569` | Course codes, timestamps, EXIF captions |
| `--accent-primary` | `#22D3EE` (Phosphor Cyan) | `#2563EB` (Drafting Cobalt) | Active states, pipeline nodes, Codeforces curve |
| `--accent-secondary` | `#F59E0B` (FPGA Amber) | `#D97706` (Copper Trace) | Achievement callouts (`-70% CPU cycles`, `ICPC`, `AS` grades) |

- **Typography Pairing:**
  - **Display / Headings:** `Space Grotesk` or `Geist Sans` (tight tracking `-0.03em`)
  - **Prose (Blogs & Journals):** `Inter` or `Newsreader` (readable `65ch` measure for long-form essays)
  - **Telemetry / Code / Course IDs:** `JetBrains Mono` (`tabular-nums` for `9.71`, `1762`, `AIR 695`)

---

## 3. Page Architecture & Personalized Modules

### Hero: The 5-Stage Personal Pipeline
- **Left Column:** Nameplate (`KAUSTAV BHOWAL`), live status pill (`B.Tech. CSE @ IIT Guwahati • 2025–2029 • CPI 9.71`), quick verified connectors (**GitHub**, **Codeforces 1762**, **LinkedIn**, **Email**), and a live `"Currently Working On"` status bar (`ALNS CVRP-PDTW in C++ • Coding Club CP Module`).
- **Right Column:** Interactive SVG **5-Stage Pipeline Diagram (`IF → ID → EX → MEM → WB`)** where each stage represents a pillar of your profile. Clicking or hovering a stage highlights live metrics below:
  - `IF` (*Academics*): IITG CSE, Sem I `9.51`, Sem II `9.90`
  - `ID` (*Competitions*): ICPC Regionalist, IICPC QuantFest Finalist, AMS Derive Rank 4
  - `EX` (*Hardware & Systems*): Artix-7 FPGA Battle Tanks, Bare-Metal C
  - `MEM` (*Optimization & ML*): Kriti ALNS 4th, 3-Card Poker Bot, Predictive Paradox
  - `WB` (*Human & Media*): Blogs, Photo Logs, Vlogs, Manthan Gold Medal Dance, Football

### Bento Telemetry & Showcase Grid
1. **Hardware & Engineering Lab (`/work`):** Interactive wireframe/schematic cards with architecture block diagrams, cycle-count comparisons, and embedded gameplay/demo captures.
2. **Live Competitive Telemetry:** Real-time **Codeforces Rating Curve** (peaking at `1762 Expert`), GitHub commit pulse, and **Chess.com (`1500` Elo)** mini-badge.
3. **Vlogs & Signal Capture Deck (`/media`):** Framed inside sleek "Oscilloscope Capture" / "Blueprint Plate" cards with custom HTML5/HLS video playback, chapter markers, and high-res photography galleries (hostel life, Chennai/IIT Bombay trips, Manthan dance, football).
4. **Journals & Technical Blogs (`/writing`):** Clean split-pane blog index separating **Long-Form Deep Dives** (FPGA Verilog, Dynamic Programming, ALNS) from **Field Journals & Opinions**, with KaTeX math and highlighted code blocks.
5. **IIT Guwahati Degree Tracker (`/academics`):** Blueprint table of Sem I–VIII coursework (`CS1216H AS`, `PH1210H AS`, `CS1213 AA`, `CS1215 AA`) linking each subject to projects and personal study notes.

---

## 4. Signature Animations & Transitions
- **Circular View Transition Theme Switch:** Clicking `Light | Dark` triggers `document.startViewTransition()` expanding a smooth radial schematic wipe across the viewport.
- **Animated SVG Signal Pulses:** Subtle glowing pulses travel along the 5-stage pipeline traces (`60fps` CSS stroke-dashoffset), pausing automatically under `prefers-reduced-motion`.
- **Drawer & Lightbox Springs:** Opening any blog post, transcript note, or photo gallery uses shared-element layout morphing (`motion/react` `layoutId`).
- **Scroll-Linked Telemetry Bar:** A hairline 2px cyan/cobalt progress bar tracks reading progress across long blogs and reflects section depth on the home page.

---

## 5. Recommended Tech Stack
- **Framework:** `Next.js 15+` (App Router) + `TypeScript`
- **Styling:** `Tailwind CSS v4` with semantic `light-dark()` variables
- **Motion:** `motion/react` + Native View Transitions API
- **Content:** `Velite` + `MDX` + `KaTeX` + `Shiki`
- **Media:** `Cloudflare R2` (photos) + `Mux` or `Cloudflare Stream` (vlogs)
- **Live Data:** Cached Server Actions / Route Handlers for GitHub GraphQL & Codeforces API
