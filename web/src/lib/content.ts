import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkRehype from "remark-rehype";
import rehypeKatex from "rehype-katex";
import rehypeStringify from "rehype-stringify";
import { createHighlighter, type Highlighter } from "shiki";

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  category: string;
  kind: "blog" | "opinion";
  readTime: string;
  summary: string;
  tags: string[];
  marginNote?: string;
  content: string;
}

export interface JournalEntry {
  slug: string;
  date: string;
  location: string;
  mood: string;
  tags: string[];
  content: string;
}

const BLOGS_DIR = path.join(process.cwd(), "content", "blogs");
const JOURNALS_DIR = path.join(process.cwd(), "content", "journals");

let highlighterPromise: Promise<Highlighter> | null = null;

async function getShikiHighlighter(): Promise<Highlighter> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ["github-dark-default"],
      langs: ["c", "cpp", "python", "verilog", "bash", "typescript", "json"],
    });
  }
  return highlighterPromise;
}

export function getAllBlogs(): BlogPost[] {
  if (!fs.existsSync(BLOGS_DIR)) return [];
  const files = fs.readdirSync(BLOGS_DIR).filter((f) => f.endsWith(".md") || f.endsWith(".mdx"));

  return files
    .map((filename) => {
      const slug = filename.replace(/\.mdx?$/, "");
      const raw = fs.readFileSync(path.join(BLOGS_DIR, filename), "utf8");
      const { data, content } = matter(raw);
      return {
        slug,
        title: String(data.title ?? slug),
        date: String(data.date ?? ""),
        category: String(data.category ?? "Notes"),
        kind: data.kind === "opinion" ? "opinion" : "blog",
        readTime: String(data.readTime ?? "4 min read"),
        summary: String(data.summary ?? ""),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        marginNote: data.marginNote ? String(data.marginNote) : undefined,
        content,
      } satisfies BlogPost;
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return getAllBlogs().find((post) => post.slug === slug);
}

export function getAllJournals(): JournalEntry[] {
  if (!fs.existsSync(JOURNALS_DIR)) return [];
  const files = fs.readdirSync(JOURNALS_DIR).filter((f) => f.endsWith(".md"));

  return files
    .map((filename) => {
      const slug = filename.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(JOURNALS_DIR, filename), "utf8");
      const { data, content } = matter(raw);
      return {
        slug,
        date: String(data.date ?? ""),
        location: String(data.location ?? "IIT Guwahati"),
        mood: String(data.mood ?? "Note"),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        content: content.trim(),
      } satisfies JournalEntry;
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function renderMarkdownToHtml(markdown: string): Promise<string> {
  const highlighter = await getShikiHighlighter();

  // Pre-highlight fenced code blocks with Shiki so code always renders in crisp dark surface
  const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g;
  const highlightedPlaceholders: string[] = [];
  const preprocessed = markdown.replace(codeBlockRegex, (_, langRaw: string | undefined, code: string) => {
    const lang = langRaw?.toLowerCase() ?? "text";
    const supported = ["c", "cpp", "python", "verilog", "bash", "typescript", "json"];
    const safeLang = supported.includes(lang) ? lang : "text";
    const html = highlighter.codeToHtml(code.trimEnd(), {
      lang: safeLang,
      theme: "github-dark-default",
    });
    const idx = highlightedPlaceholders.length;
    highlightedPlaceholders.push(`<div class="folio-code-block">${html}</div>`);
    return `\n\n@@CODE_BLOCK_${idx}@@\n\n`;
  });

  const processed = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeKatex)
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(preprocessed);

  let html = String(processed);
  highlightedPlaceholders.forEach((snippet, idx) => {
    html = html.replace(`<p>@@CODE_BLOCK_${idx}@@</p>`, snippet).replace(`@@CODE_BLOCK_${idx}@@`, snippet);
  });

  return html;
}
