import type { FeedOptions, Item } from "feed";
import fs from "node:fs";
import path, { dirname } from "node:path";
import { Feed } from "feed";
import matter from "gray-matter";
// @ts-expect-error markdown-it does not ship bundled TypeScript declarations
import MarkdownIt from "markdown-it";

const DOMAIN = "https://gopalverma.com";
const AUTHOR = {
  name: "Gopal Verma",
  email: "hi@gopalverma.com",
  link: DOMAIN,
};
const markdown = MarkdownIt({
  html: true,
  breaks: true,
  linkify: true,
});

interface RawNotebookCell {
  cell_type: "markdown" | "code" | "raw";
  source: string | string[];
  outputs?: unknown[];
}

interface RawNotebook {
  cells: RawNotebookCell[];
}

interface FeedPostItem {
  title: string;
  description?: string;
  summary: string;
  content: string;
  link: string;
  date: Date;
  publishedAt: string;
  image?: string;
}

function joinSource(source: string | string[] | undefined): string {
  if (!source) return "";
  return Array.isArray(source) ? source.join("") : String(source);
}

function normalizePublishedAt(rawDate: unknown, fallbackMtime: Date): string {
  if (!rawDate) {
    return fallbackMtime.toISOString().split("T")[0];
  }
  if (rawDate instanceof Date) {
    return rawDate.toISOString().split("T")[0];
  }
  return String(rawDate);
}

function parseIpynbForFeed(
  filePath: string,
  routePrefix: string,
): FeedPostItem {
  const slugAsParams = path.basename(filePath, ".ipynb");
  const rawJson = fs.readFileSync(filePath, "utf-8");
  const nb: RawNotebook = JSON.parse(rawJson);
  const stat = fs.statSync(filePath);

  let frontmatterData: Record<string, any> = {};
  let firstCellCleanedSource: string | undefined = undefined;

  if (nb.cells.length > 0 && nb.cells[0].cell_type === "markdown") {
    const rawFirst = joinSource(nb.cells[0].source);
    if (rawFirst.trimStart().startsWith("---")) {
      try {
        const parsed = matter(rawFirst);
        if (parsed.data && Object.keys(parsed.data).length > 0) {
          frontmatterData = parsed.data;
          firstCellCleanedSource = parsed.content.trim();
        }
      } catch {
        // Ignore frontmatter parse errors and treat as regular markdown
      }
    }
  }

  const markdownSegments: string[] = [];
  for (let i = 0; i < nb.cells.length; i++) {
    const cell = nb.cells[i];
    const rawSource =
      i === 0 && firstCellCleanedSource !== undefined
        ? firstCellCleanedSource
        : joinSource(cell.source);

    if (!rawSource.trim() && (!cell.outputs || cell.outputs.length === 0)) {
      continue;
    }

    if (cell.cell_type === "markdown") {
      markdownSegments.push(rawSource);
    }
  }

  const humanizedSlug = slugAsParams
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  const title = frontmatterData.title || humanizedSlug;
  const summary =
    frontmatterData.summary || frontmatterData.description || title;
  const publishedAt = normalizePublishedAt(
    frontmatterData.publishedAt || frontmatterData.date,
    stat.mtime,
  );
  const rawMarkdown = markdownSegments.join("\n\n");

  return {
    title,
    description: frontmatterData.description,
    summary,
    content: markdown.render(rawMarkdown || summary),
    link: `${DOMAIN}${routePrefix}/${slugAsParams}`,
    publishedAt,
    date: new Date(publishedAt),
    image: frontmatterData.image,
  };
}

function parseMdxForFeed(filePath: string, routePrefix: string): FeedPostItem {
  const slugAsParams = path.basename(filePath, ".mdx");
  const rawContent = fs.readFileSync(filePath, "utf-8");
  const stat = fs.statSync(filePath);
  const { data, content } = matter(rawContent);

  const title = data.title || slugAsParams;
  const summary = data.summary || data.description || title;
  const publishedAt = normalizePublishedAt(
    data.publishedAt || data.date,
    stat.mtime,
  );

  return {
    title,
    description: data.description,
    summary,
    content: markdown.render(content.trim() || summary),
    link: `${DOMAIN}${routePrefix}/${slugAsParams}`,
    publishedAt,
    date: new Date(publishedAt),
    image: data.image,
  };
}

function loadSectionPosts(
  sectionDir: string,
  routePrefix: string,
): FeedPostItem[] {
  const fullDir = path.join(process.cwd(), "content", sectionDir);
  if (!fs.existsSync(fullDir)) {
    return [];
  }

  const entries = fs.readdirSync(fullDir);
  const ipynbFiles = entries.filter((f) => f.endsWith(".ipynb"));
  const mdxFiles = entries.filter((f) => f.endsWith(".mdx"));

  const ipynbPosts = ipynbFiles.map((file) =>
    parseIpynbForFeed(path.join(fullDir, file), routePrefix),
  );
  const seenSlugs = new Set(
    ipynbFiles.map((file) => path.basename(file, ".ipynb")),
  );

  const mdxPosts = mdxFiles
    .filter((file) => !seenSlugs.has(path.basename(file, ".mdx")))
    .map((file) => parseMdxForFeed(path.join(fullDir, file), routePrefix));

  return [...ipynbPosts, ...mdxPosts];
}

async function run() {
  await buildRSS();
}

async function buildRSS() {
  const options: FeedOptions = {
    title: "Gopal Verma",
    description: "Gopal Verma's Portfolio",
    id: DOMAIN,
    link: DOMAIN,
    copyright: `CC BY-NC-SA 4.0 ${new Date().getFullYear()} © Gopal Verma`,
    feedLinks: {
      json: `${DOMAIN}/feed.json`,
      atom: `${DOMAIN}/feed.atom`,
      rss: `${DOMAIN}/feed.xml`,
    },
  };

  const blogPosts = loadSectionPosts("blogs", "/diary/blogs");
  const notePosts = loadSectionPosts("notes", "/diary/notes");
  const researchPosts = loadSectionPosts("research", "/diary/research");

  const allPosts = [...blogPosts, ...notePosts, ...researchPosts]
    .filter((post) => post.publishedAt)
    .sort((a, b) => b.date.getTime() - a.date.getTime());

  await writeFeed("feed", options, allPosts);
}

async function writeFeed(
  name: string,
  options: FeedOptions,
  items: FeedPostItem[],
) {
  options.author = AUTHOR;
  options.image = `${DOMAIN}/og.jpg`;
  options.favicon = `${DOMAIN}/favicon.ico`;

  const feed = new Feed(options);

  items.forEach((item) => {
    feed.addItem({
      title: item.title,
      id: item.link,
      link: item.link,
      description: item.description || item.summary,
      content: item.content,
      author: [AUTHOR],
      date: item.date,
      image: item.image ? `${DOMAIN}${item.image}` : undefined,
    } as Item);
  });

  fs.mkdirSync(dirname(`./public/${name}`), { recursive: true });
  fs.writeFileSync(`./public/${name}.xml`, feed.rss2(), "utf-8");
  fs.writeFileSync(`./public/${name}.atom`, feed.atom1(), "utf-8");
  fs.writeFileSync(`./public/${name}.json`, feed.json1(), "utf-8");
}

run();
