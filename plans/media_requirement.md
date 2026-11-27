# Personalization Media, Certificates & Assets Checklist

> Use this checklist to gather and drop in real portraits, digital certificates, online verification links, project visuals, photos, videos, audio clips, and repo URLs for the portfolio (`web/`).

---

## 1. Portraits & Visual Identity (`/`, Navbar, `/resume`, Social Previews)

- [ ] **Primary Portrait (`hero-portrait.jpg` / `.webp`)** — Clean headshot or upper-body photo (replaces the `KB` monogram pill and serves as social preview thumbnail).
- [ ] **Candid Campus / Lab Photo (`about-iitg.jpg`)** — Working in a lab, hostel desk, or walking on the IIT Guwahati campus for About/Writing headers.
- [ ] **Optional Signature / Icon** — Transparent PNG/SVG signature for `/resume` and long-form essay sign-offs.

---

## 2. Digital Certificates & Online Credentials (`/academics`, `/cp`, & Certificates Vault)

> **Privacy Note:** Before uploading PDFs or scans, confirm you are comfortable with any IDs, dates, or addresses visible—or note which fields to redact/crop out before publishing.

### A. Competitive Programming & National Contests
- [ ] **ICPC Asia Kanpur Onsite Regional Certificate (2026)** — PDF/image + online verification URL (if listed on the ICPC portal).
- [ ] **ICPC Asia Amritapuri Onsite Regional Certificate (2026)** — PDF/image + online verification URL.
- [ ] **IICPC QuantFest 2026 Certificates** — Prelims (`57 / 11,000+`) and Chennai Regionals/Grand Finale (`49 / 600+`) PDFs/scans + any online credential link.
- [ ] **AMS Derive'26 Certificate (IIT Bombay)** — Rank `4 / 2,500+` certificate PDF/image + official results link (if public).
- [ ] **AMS Ascent'26 Merit / Qualification Proof** — Rank `80` Round 1 / Top `133` Round 2 qualifier certificate or mail proof.
- [ ] **Kriti 2026 (4th Place — Heterogeneous Fleet Mobility)** — Technical Board / Hostel merit certificate.

### B. Olympiads & Academic Entrances
- [ ] **RMO 2024 State Topper Certificate (`83 / 102`)** — Official merit certificate PDF/scan.
- [ ] **INMO Training Camp Certificate (ISI Kolkata, 2024)** — Camp participation/merit certificate.
- [ ] **JEE Advanced 2025 (`AIR 695`), WBJEE 2025 (`AIR 86`), JEE Mains 2025 (`99.874%ile`)** — Redacted scorecard proofs (optional, for clickable verification badges).

### C. Positions of Responsibility, Clubs & Extra-Curriculars
- [ ] **Coding Club IIT Guwahati — Senior Coordinator (CP Module)** — Official appointment/tenure letter or Tech Board certificate (`2026–2027`).
- [ ] **Manthan Inter-Hostel Group Dance Gold Medal (2026)** — Certificate PDF/scan + photo of medal/trophy.
- [ ] **Intra-Batch Football Tournament Silver Medal (2026)** — Certificate / medal photo.
- [ ] **Finance Club (`3-Card Poker Bot`) & IITG.ai (`Predictive Paradox`)** — Club project/challenge certificates (if issued).

### D. Online Verify-Live Certificates & Extra Coding Profiles
- [ ] **Online Course / Platform Certifications (if any):** Coursera, edX, NPTEL, Kaggle, Credly, AWS, or AMD/Xilinx Vivado links + downloaded PDFs (e.g., `coursera.org/verify/...`).
- [ ] **Additional CP Handles (optional):** CodeChef, AtCoder, or HackerRank accounts to display alongside Codeforces (`kaustavbhowal`) and LeetCode (`kaustav_bhowal`) on `/cp`.

---

## 3. Project Visuals, Videos & Exact Repo Links (`/work`)

- [ ] **Exact GitHub Repository URLs** for each of the 5 projects:
  - [ ] *Hardware-Accelerated Battle Tanks*
  - [ ] *Mobility Optimization via Heterogeneous Fleet (ALNS)*
  - [ ] *3-Card Poker Bot*
  - [ ] *Predictive Paradox*
  - [ ] *Hackathon Squad Solver*
- [ ] **Hardware-Accelerated Battle Tanks Media:**
  - [ ] Photo of the **Artix-7 FPGA board** wired up on your desk/lab.
  - [ ] Short **gameplay screen recording / camera clip** (`.mp4` / `.gif`) showing tank movement, 64-angle barrel rendering, and destructible walls.
  - [ ] **Xilinx Vivado block design / synthesis / utilization screenshot** or waveform capture.
- [ ] **Mobility Optimization (ALNS) Media:** Screenshot or recording of the frontend route visualization + convergence plot.
- [ ] **3-Card Poker Bot, Predictive Paradox & Hackathon Squad:** UI screenshots, training/forecasting charts, or benchmark plots.

---

## 4. Photo Essays & Gallery Pictures (`/media` & `/atlas`)

*(Replaces all gradient placeholders in `web/src/data/media.ts`; include short captions and optional camera/location notes.)*

- [ ] **IIT Guwahati Campus & Labs (`3–6 photos`):** Serpentine Lake, Brahmaputra views, Academic Complex, hostel corridor mornings, late-night lab/whiteboard sketches.
- [ ] **Manthan Group Dance Gold (`3–5 photos`):** Stage performance under lights, 2 AM rehearsal snapshots, team holding the medal/trophy.
- [ ] **Intra-Batch Football Silver (`2–4 photos`):** Matchday action shots, floodlit IITG ground, team huddle / medal photo.
- [ ] **National Contest Circuit (`6–10 photos` across `/media` & `/atlas` pins):**
  - [ ] *ICPC Kanpur & Amritapuri:* Team *chal gaya toh theek*, contest hall, balloons, badges.
  - [ ] *Chennai (IICPC QuantFest):* Grand Finale badge/lanyard, venue/team photos.
  - [ ] *IIT Bombay (AMS Derive'26):* Campus shots, stage/certificate photo.
  - [ ] *ISI Kolkata (INMO Camp 2024):* Camp photo / campus shot.
- [ ] **Coding Club CP Sessions (`1–2 photos`):** Teaching/mentoring junior batches or hosting an institute contest.

---

## 5. Vlogs & Video Stories (`/media` Theater Player)

*(Provide `.mp4` clips, YouTube public/unlisted links, or Cloudflare R2 / Mux URLs with chapter notes.)*

- [ ] **Chennai QuantFest & IIT Bombay Travel/Contest Vlog (`Vlog #03`)**
- [ ] **ICPC Kanpur / Amritapuri Contest Vlog (`Vlog #02`)**
- [ ] **Manthan Dance Performance Full Video or Practice Reel (`Vlog #01`)**
- [ ] **Football Tournament Highlight Clip / IITG Monsoon Campus Reel**
- [ ] **Chapter Timestamps:** List exact timestamps (e.g., `00:00 Hostel Prep`, `02:14 Arena`) and companion notes for each video.

---

## 6. Audio Clips (Journals, Blog Intros & Soundscapes)

- [ ] **Voice Memos / Post-Contest Reflections (`.mp3` / `.m4a`):** Short 30s–3min audio notes from ICPC, QuantFest, or late-night builds for **Journals (`/writing#journals`)**.
- [ ] **Blog Audio Walkthroughs:** Short voice intros at the top of technical essays (e.g., *"Why we built Custom-0 SIMD on Artix-7..."*).
- [ ] **Stage / Ambient / Focus Audio:** Manthan performance track excerpt (if shareable), campus soundscapes, or favorite coding playlist link.

---

## 7. Real Writing, LinkedIn & Academic Notes (`/writing`, `/academics`)

- [ ] **LinkedIn Exact "About" Bio + Featured Post Embed URLs:** On LinkedIn click `... → Embed this post` on 2–4 posts and share the embed `src` URLs (or post URLs + text) to pin inline on `/writing#linkedin`.
- [ ] **Real Blog / Opinion Drafts & Journal Entries:** Replace or expand the 4 starter essays & 4 journal entries with your own drafts, rough bullet points, or experiences.
- [ ] **Course Study Notes / Cheat Sheets (Optional):** PDFs or Markdown notes from IITG courses (`CS1216H`, `CS1215`, `MA1252`, etc.) to link inside `/academics`.

---

## Delivery & File Size Guidelines

- **Images & Certificate PDFs (`< 5 MB` each):** Drop them into a staging folder (e.g., `assets-inbox/` or `web/public/`) for organization, compression, and linking.
- **Large Videos / Long Audio (`> 20 MB`):** Keep `.mp4` videos out of Git if they exceed ~25–50 MB (GitHub caps files at 100 MB). Use **YouTube (unlisted/public) links**, **Cloudflare R2 / Mux**, or compressed showcase clips (`<= 15 MB`) if bundling inside the repo.
