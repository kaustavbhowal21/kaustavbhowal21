# Theme 4: `Spatial Observatory & Knowledge Graph` — Node-Graph & Story Map

![Spatial Observatory and Knowledge Graph UI Mockup](C:/Users/kaust/.gemini/antigravity/brain/4c3a924b-8458-4350-85ff-62d1b8366c72/theme_4_spatial_graph_final_1795728079961.jpg)

*(Visual Concept Render — Note: Far-left pin in the mockup renders "Kolkata" slightly inaccurately; final implementation maps exact locations cleanly from structured geo-data.)*

---

## 1. Concept & Identity
**`Spatial Observatory & Knowledge Graph`** celebrates what makes your engineering brain tick: **Graph Theory (`CS1216H AS`) and Routing & ALNS Optimization**. Instead of a flat vertical list of links, your portfolio greets visitors with a **clean, interactive constellation graph** showing how your IIT Guwahati degree, competitive programming, hardware projects, blogs, and vlogs connect—paired with a **geographic Travel & Media Atlas** tracing your journeys across India.

- **Best For:** Making an unforgettable first impression—especially for Graph/OR/Systems researchers, founders, and visitors who love visual exploration.
- **Core Vibe:** Obsidian Canvas meets interactive topographic cartography.

---

## 2. Dual-Mode Color System & Typography

| Design Token | Dark Mode (`Deep Space Cartography`) | Light Mode (`Topographic Atlas`) | Role |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#060913` + faint contour lines | `#F8FAFC` + crisp topo contour lines `#E2E8F0` | Cartographic viewport backdrop |
| `--bg-surface` | `rgba(15, 23, 42, 0.78)` | `rgba(255, 255, 255, 0.88)` | Floating node detail drawers & glass header |
| `--border-hairline` | `rgba(56, 189, 248, 0.22)` | `#CBD5E1` | Drawer & timeline strip borders |
| `--text-primary` | `#F8FAFC` | `#0F172A` | Node labels, titles, reading text |
| `--text-muted` | `#94A3B8` | `#475569` | Coordinates, dates, course tags |
| `--accent-primary` | `#38BDF8` (Luminous Cyan) | `#4F46E5` (Cartographic Indigo) | Active nodes, glowing Bezier edges, pins |
| `--accent-secondary` | `#A78BFA` (Observatory Violet) | `#059669` (Topographic Emerald) | Cross-domain connections & milestone pins |

- **Typography Pairing:**
  - **UI & Headers:** `Plus Jakarta Sans` or `Inter`
  - **Story & Essay Prose:** `Source Serif 4` / `Inter`
  - **Graph Node IDs & Coordinates:** `JetBrains Mono`

---

## 3. Page Architecture & Personalized Modules

### Interactive Knowledge Graph Canvas (`/`)
- **Central Hub Node:** `Kaustav Bhowal (IITG CSE • CPI 9.71)`
- **Primary Cluster Nodes:**
  1. **Algorithms & ICPC:** Links to Codeforces `1762`, ICPC Regionalist 2026, Coding Club Senior Coordinator, and DP/Graph Theory blogs.
  2. **Algorithms & ALNS:** Links to *Mobility Optimization (Kriti 4th Place)*, *Hackathon Squad*, `CS1216H Graph Theory`, and an interactive route visualizer!
  3. **FPGA & RISC-V:** Links to *Hardware-Accelerated Battle Tanks*, `CS1215 Digital Design`, and Verilog/C deep-dive posts.
  4. **Quant & ML:** Links to *AMS Derive Rank 4*, *IICPC QuantFest*, *3-Card Poker Bot*, *Predictive Paradox*, `MA1252 Probability`.
  5. **Vlogs, Journals & Campus Life:** Links to *Manthan Dance Gold Medal*, *Football Silver Medal*, *Chess 1500*, and personal opinion essays.
- **Right Slide-Over Node Drawer:** Clicking any node smoothly opens a clean context panel with project metrics, connected IITG courses, related blog posts, and repo/demo buttons—while preserving an accessible **"List / Reader View" toggle** for rapid scanning!

### Media & Travel Atlas (Bottom Route Strip + `/atlas`)
- Powered by an interactive coordinate route explorer:
  - **Kolkata:** RMO 2024 State Topper (`83/102`), ISI Kolkata INMO Camp, Schooling (`98.0%` / `95.8%`).
  - **Guwahati (IITG Campus):** B.Tech CSE Life, Hostel Diaries, Manthan Gold Medal, Football Silver Medal, Coding Club Contests.
  - **Chennai:** IICPC QuantFest Grand Finale Vlog & Photo Album.
  - **IIT Bombay:** AMS Derive '26 Finals (Rank 4) Photo Journal.
  - **Kanpur / Amritapuri:** ICPC Onsite Regionals Stories & Team *chal gaya toh theek* photos.

---

## 4. Signature Animations & Transitions
- **Live Bezier Path Illumination:** Hovering or selecting any graph node smoothly traces light pulses along connected Bezier edges while softly dimming unrelated clusters (`opacity: 0.3`).
- **Map Fly-To Camera Transitions:** Clicking a pin on the Media Atlas smoothly pans and focuses the route canvas with eased transitions, opening that city's vlog reel and photo gallery.
- **Scroll-Driven Story Mode:** Below the fold (or in `/chronicle`), scroll-triggered timeline chapters smoothly transition node highlights as visitors read your chronological journey.
- **Accessible Fallback:** Full keyboard Tab navigation across graph nodes + instant 1-click switch to standard Bento/List view on small viewports or `prefers-reduced-motion`.

---

## 5. Recommended Tech Stack
- **Framework:** `Next.js 15+` (App Router) + `TypeScript`
- **Graph Engine:** Custom responsive **SVG + D3-Force / React Flow** (lightweight pre-computed layout for instant 0ms hydration!)
- **Journey Atlas:** Custom interactive SVG coordinate & route visualization
- **Motion:** `motion/react` + Lenis smooth scroll
- **Content & Media:** `Velite` + `MDX` + `Cloudflare R2` (photos/EXIF) + `Mux` (vlogs)
