# Theme 3: `Command Palette OS` (`kaustavOS v2.6`) — Spatial Developer Workspace

![Command Palette OS UI Mockup](C:/Users/kaust/.gemini/antigravity/brain/4c3a924b-8458-4350-85ff-62d1b8366c72/theme_3_command_os_1795728068460.jpg)

---

## 1. Concept & Identity
**`Command Palette OS` (`kaustavOS`)** turns your portfolio into an ultra-responsive, glassmorphic personal operating system inspired by **Raycast, Linear, and macOS/visionOS**. Instead of forcing visitors to scroll endlessly to discover whether you're a systems builder, competitive programmer, IIT Guwahati scholar, or vlogger, everything lives one keypress (`Cmd + K`) or one floating dock click away—while remaining 100% accessible via standard clean URLs (`/work`, `/blogs`, `/vlogs`, `/academics`).

- **Best For:** Software engineers, developer-tool builders, startups, and keyboard-loving recruiters who adore crisp software craft.
- **Core Vibe:** Fast, tactile, translucent developer cockpit with built-in media cinema and terminal easter eggs.

---

## 2. Dual-Mode Color System & Typography

| Design Token | Dark Mode (`Obsidian Studio`) | Light Mode (`Porcelain Glass`) | Role |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#09090B` + subtle indigo/emerald mesh aura | `#F4F5F8` + subtle pearl ambient gradient | Spatial desktop canvas |
| `--bg-glass` | `rgba(24, 24, 27, 0.72)` (`backdrop-blur-xl`) | `rgba(255, 255, 255, 0.78)` (`backdrop-blur-xl`) | Floating command modal, sidebars, dock |
| `--border-glass` | `rgba(255, 255, 255, 0.10)` | `rgba(15, 23, 42, 0.08)` | Specular frosted glass rims |
| `--text-primary` | `#FAFAFA` | `#0F172A` | Crisp window titles & reading body |
| `--text-muted` | `#A1A1AA` | `#64748B` | Keyboard shortcuts, file metadata |
| `--accent-primary` | `#6366F1` (Electric Indigo) | `#2563EB` (Cobalt Glass) | Focused command row, active workspace tab |
| `--accent-status` | `#10B981` (Signal Emerald) | `#059669` (Mint Slate) | Live online pulse, GitHub commits, AC status |

- **Typography Pairing:**
  - **UI & Headings:** `Geist Sans` / `Inter`
  - **Long-form Blogs & Opinions:** `Newsreader` or clean `Inter` inside a distraction-free Reader Window
  - **Commands & Code:** `Geist Mono` / `JetBrains Mono`

---

## 3. Page Architecture & Personalized Modules

### Top System Bar & Persistent Floating Dock
- **Menu Bar:** `kaustav@iitg:~` identity badge on the left, clean centered route tabs (`Overview`, `Projects`, `Blogs`, `Vlogs`, `Education`), and live status tray (`CF 1762 | CPI 9.71 | Light/Dark Toggle`) on the right.
- **Bottom Dock (Responsive Mobile Tab Bar on Phones):** Quick-launch icons for **Home**, **Interactive Terminal**, **Photo Gallery**, **Vlog Cinema**, **IITG Academics**, and **Theme/Preferences**.

### Centerpiece: Universal `Cmd + K` Omni-Launcher
- Fuzzy-searches **everything** across your portfolio in real time:
  - *Projects:* `> Open: Hardware Battle Tanks FPGA` / `> Run: ALNS Route Demo`
  - *Writing & Opinions:* `> Read: Why I Love Graph Theory & ALNS` / `> Read: RMO to IIT Guwahati`
  - *Media:* `> Watch: IIT Bombay AMS Derive Vlog` / `> Photos: Manthan Gold Medal`
  - *External & Actions:* `> Copy Email` / `> Fetch Live Codeforces` / `> Open GitHub`

### Workspace Modules
1. **Left Profile & Live Telemetry Sidebar:**
   - Verified IIT Guwahati CSE badge, GitHub / LinkedIn / Codeforces / Chess.com (`1500`) quick links, and a **live GitHub contribution heatmap** updated via cached GraphQL API.
   - `"Currently Working On"` live widget: *ALNS CVRP-PDTW in C++*, *Dynamic Programming*, *Coding Club CP Module*.
2. **Right "Recent Media & Journals" Feed:**
   - Inline video player preview card for your latest vlog with timestamps + markdown preview card for your newest blog post or opinion piece.
3. **Interactive Terminal Drawer (`>`):**
   - Optional fun CLI window supporting commands like `whoami`, `cat transcript.json`, `ls achievements/`, `open battle-tanks`, and `chess --elo` for curious technical visitors.
4. **Full-Screen "Reader & Cinema" Modes:**
   - Clicking any blog or vlog expands out of the dashboard into a spacious, zero-distraction full-width reading/theater layout with clean URLs (`/writing/[slug]`, `/media/vlogs/[slug]`) so sharing links on LinkedIn works natively.

---

## 4. Signature Animations & Transitions
- **Spring Window Morphing:** Switching workspace tabs (`Overview` ↔ `Projects` ↔ `Education`) uses smooth `motion/react` `layoutId` pill glides and crisp 180ms glass scale/fade transitions.
- **Spotlight Mouse Halo:** Subtle radial specular highlight follows the cursor across frosted glass card borders.
- **Persistent Floating Vlog Mini-Player:** Start a vlog inside `/vlogs`, navigate to `/projects` or `/blogs`, and the video seamlessly docks into a corner Picture-in-Picture glass card without interrupting playback!
- **Command Palette Elastic Entrance:** `Cmd+K` opens with crisp spring physics (`stiffness: 420, damping: 32`) and keyboard arrow-navigation sound/visual highlight (optional muted toggle).

---

## 5. Recommended Tech Stack
- **Framework:** `Next.js 15+` (App Router) + `TypeScript`
- **UI & Command Menu:** `cmdk` (by Paco Coursey) + `Radix UI` primitives + `Tailwind CSS v4`
- **Motion:** `motion/react` (shared layout & persistent PiP player)
- **Content & Search Index:** `Velite` / `MDX` + build-time JSON search index (`Fuse.js` or `orama`)
- **Video & Photos:** `Mux` / `Cloudflare Stream` + `Cloudflare R2`
- **Comments & Reactions:** `Giscus` (GitHub Discussions) inside the reader drawer
