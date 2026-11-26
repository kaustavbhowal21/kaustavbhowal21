# Theme 2: `Editorial Bento Chronicle` — Swiss-Grid Magazine & Digital Garden

![Editorial Bento Chronicle UI Mockup](C:/Users/kaust/.gemini/antigravity/brain/4c3a924b-8458-4350-85ff-62d1b8366c72/theme_2_editorial_bento_v3_1795728085439.jpg)

---

## 1. Concept & Identity
**`Editorial Bento Chronicle`** is a warm, high-taste, personality-rich editorial home inspired by **Stripe Press, Monocle Magazine, and Teenage Engineering**. Instead of looking like a cold template, it treats your portfolio like a living quarterly publication and **digital garden**—pairing academic heavyweight stats (`CPI 9.71`, `ICPC '26`, `RMO State Topper`) effortlessly alongside campus photography, Manthan dance memories, football stories, and thoughtful opinion essays.

- **Best For:** Showcasing your complete multidimensional self—equally impressive to Quant/SWE hiring managers, professors, and creative friends following your vlogs and journals.
- **Core Vibe:** Tactile newsprint craftsmanship in Light Mode; intimate late-night reading room in Dark Mode.

---

## 2. Dual-Mode Color System & Typography

| Design Token | Light Mode (`Warm Newsprint`) | Dark Mode (`Midnight Folio`) | Role |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#FAF8F5` | `#111113` | Warm bone alabaster / matte carbon backdrop |
| `--bg-surface` | `#FFFFFF` | `#18181B` | Bento tiles & editorial essay containers |
| `--border-hairline` | `#E4E0D8` | `#27272A` | Sharp 1px Swiss-grid section borders |
| `--text-primary` | `#141413` | `#EFECE6` | Deep charcoal ink / warm parchment text |
| `--text-muted` | `#63605B` | `#A19E95` | Dates, read times, course credits |
| `--accent-primary` | `#E04F33` (Terracotta Vermilion) | `#FF6B4A` (Warm Coral) | Active nav underline, status dots, pull quotes |
| `--accent-secondary` | `#1E3A5F` (Academic Navy) | `#60A5FA` (Sky Slate) | Transcript badges & technical links |

- **Typography Pairing:**
  - **Editorial Display & Essay Titles:** `Instrument Serif` or `Fraunces` (expressive warmth for stories, opinions, and headline hooks)
  - **UI & Subheadings:** `Plus Jakarta Sans` / `Inter`
  - **Course Codes & Metrics:** `JetBrains Mono`

---

## 3. Page Architecture & Personalized Modules

### Swiss-Grid Asymmetric Bento Homepage
1. **Hero Editorial Tile (2-Column):**
   - Headline in serif display typography (*"Engineering Systems, Algorithms & Stories from IIT Guwahati"*) + crisp portrait/campus photo + verification pills (`CPI 9.71`, `RMO State Topper`, `ICPC '26`).
2. **"Currently Building & Learning" Live Ticker Tile:**
   - Clean bulleted status panel synced to `now.json`:
     - `ALNS Routing Solver in C++ (CVRP-PDTW)`
     - `Dynamic Programming & Graph Theory`
     - `Coding Club CP Mentoring`
     - `Chess.com 1500 Elo`
3. **Featured Research & Projects Tile:**
   - Scannable index linking into rich technical case studies (*Battle Tanks FPGA*, *Mobility Optimization ALNS*, *3-Card Poker Bot*, *Predictive Paradox*, *Hackathon Squad*).
4. **Photo Essay & Vlog Deck Tile:**
   - Dual visual tile showcasing an IIT Guwahati campus photo card alongside a sleek playable video reel (*"Manthan Gold Medal & Hostel Diaries"*, *"Chennai QuantFest Journey"*).
5. **IITG B.Tech Transcript Matrix Tile:**
   - Interactive pill matrix displaying key courses (`CS1216H AS`, `PH1210H AS`, `CS1213 AA`, `CS1215 AA`, `MA1252 AA`) — clicking expands full Sem I (`9.51`) & Sem II (`9.90`) grade breakdowns, course notes, and project mappings.

### Dedicated Content Hubs
- **`/journal` (Digital Garden & Opinions):** Evergreen essays tagged by maturity (*Seedling*, *Budding*, *Evergreen*), filterable across *Engineering*, *Algorithms*, *Opinions*, and *Campus Life*.
- **`/vlogs` & `/photos`:** Magazine-style horizontal filmstrips and photo-story chapters pairing images with prose captions and camera EXIF details.
- **`/connect`:** Integrated GitHub contribution summary, Codeforces rating (`1762`), LinkedIn card, and RSS subscription box.

---

## 4. Signature Animations & Transitions
- **View Transitions Page Morph:** Clicking any Bento tile smoothly expands its hairline border and title seamlessly into the dedicated full-page route (`view-transition-name`).
- **Editorial Scroll Choreography:** Subtle CSS `animation-timeline: view()` fades and lifts photo captions and pull-quotes gently as you read.
- **Hover Image Reveal & Tilt:** Hovering project list rows reveals subtle corner thumbnail previews; course pills scale cleanly (`1.03x`) with tactile spring easing.
- **Instant Warm-Contrast Theme Flip:** Sun/moon toggle switches seamlessly between `Warm Newsprint` and `Midnight Folio` with `color-scheme` support for native scrollbars and inputs.

---

## 5. Recommended Tech Stack
- **Framework:** `Astro 5` (with React/Svelte Islands) **or** `Next.js 15+` (App Router)
- **CMS / Writing Experience:** `Keystatic` (for effortless browser-based MDX + photo uploads saved straight to Git)
- **Styling:** `Tailwind CSS v4` + `@tailwindcss/typography` (customized for serif/sans editorial prose)
- **Math & Code:** `remark-math` + `rehype-katex` + `Shiki`
- **Media:** `Cloudflare R2` + `Lightbox` (`yet-another-react-lightbox` or custom native `<dialog>` popover)
