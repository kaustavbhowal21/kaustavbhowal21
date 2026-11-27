# Kaustav Bhowal — Personal Portfolio (`web/`)

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Motion**, **KaTeX**, and **Shiki** using the **Editorial Bento Chronicle (Hybridized Edition)** theme (`Warm Newsprint` Light ↔ `Midnight Folio` Dark).

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Adding Content

- **Blogs & Opinions:** Add a Markdown file to `content/blogs/<slug>.md` with frontmatter (`title`, `date`, `category`, `kind: "blog" | "opinion"`, `readTime`, `summary`, `tags`, optional `marginNote`). Supports LaTeX math (`$...$` / `$$...$$`) and syntax-highlighted code blocks.
- **Journals:** Add a dated Markdown file to `content/journals/<YYYY-MM-DD-slug>.md` (`date`, `location`, `mood`, `tags`).
- **Vlogs & Photo Albums:** Update `src/data/media.ts` (drop your Cloudflare R2 MP4/HLS link or Mux URL into `videoUrl`).
- **Currently Working On:** Edit `src/data/now.ts`.
- **IIT Guwahati Courses & Transcript:** Edit `src/data/academics.ts`.
- **Profile, Projects & Achievements:** Edit `src/data/profile.ts` (updates Home, Work, Academics, and `/resume` simultaneously).
- **LinkedIn Bio & Embedded Posts:** Update `src/data/linkedin.ts` with your exact LinkedIn "About" bio and any official LinkedIn post embed URLs (`... -> Embed this post`) to pin posts inline on `/writing`.
- **Competitive Programming (`/cp`) & Live APIs:** Update your "Recent Update" banner, Codeforces/LeetCode handles, or contest highlights in `src/data/cp.ts`. Your live Codeforces (`kaustavbhowal`) and LeetCode (`kaustav_bhowal`) stats update dynamically on request via `GET /api/cp`.
