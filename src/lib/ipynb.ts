import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { allResearch, allNotes } from "contentlayer/generated";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeKatex from "rehype-katex";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";

const RESEARCH_DIR = path.join(process.cwd(), "content", "research");
const NOTES_DIR = path.join(process.cwd(), "content", "notes");

export interface RawNotebookOutput {
  output_type: "stream" | "display_data" | "execute_result" | "error";
  name?: "stdout" | "stderr";
  text?: string | string[];
  data?: Record<string, string | string[] | Record<string, unknown>>;
  metadata?: Record<string, unknown>;
  execution_count?: number | null;
  ename?: string;
  evalue?: string;
  traceback?: string[];
}

export interface RawNotebookCell {
  cell_type: "markdown" | "code" | "raw";
  execution_count?: number | null;
  metadata?: Record<string, unknown>;
  source: string | string[];
  outputs?: RawNotebookOutput[];
}

export interface RawNotebook {
  cells: RawNotebookCell[];
  metadata?: {
    title?: string;
    publishedAt?: string;
    date?: string;
    summary?: string;
    description?: string;
    duration?: string;
    subject?: string;
    kernelspec?: {
      display_name?: string;
      language?: string;
      name?: string;
    };
    language_info?: {
      name?: string;
      version?: string;
    };
    [key: string]: unknown;
  };
  nbformat: number;
  nbformat_minor: number;
}

export interface RenderedNotebookOutput {
  outputType: "stream" | "display_data" | "execute_result" | "error";
  streamName?: "stdout" | "stderr";
  text?: string;
  html?: string;
  markdownHtml?: string;
  svg?: string;
  imageMime?: "image/png" | "image/jpeg" | "image/webp";
  imageData?: string;
  json?: string;
  executionCount?: number | null;
  ename?: string;
  evalue?: string;
  traceback?: string;
}

export interface RenderedNotebookCell {
  id: string;
  cellType: "markdown" | "code" | "raw";
  rawSource: string;
  renderedHtml: string;
  executionCount?: number | null;
  language: string;
  outputs: RenderedNotebookOutput[];
}

export interface ResearchItem {
  id: string;
  title: string;
  publishedAt: string;
  summary: string;
  duration: string;
  subject?: string;
  slug: string;
  slugAsParams: string;
  format: "ipynb" | "mdx";
  rawMarkdownForToc: string;
  language?: string;
  kernelName?: string;
  cells?: RenderedNotebookCell[];
  mdxCode?: string;
}

export interface NoteItem extends ResearchItem {
  subject: string;
}

function joinSource(source: string | string[] | undefined): string {
  if (!source) return "";
  return Array.isArray(source) ? source.join("") : String(source);
}

// Strip ANSI escape codes from terminal / traceback outputs
function stripAnsi(str: string): string {
  return str.replace(
    // eslint-disable-next-line no-control-regex
    /[\u001b\u009b][[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-ORZcf-nqry=><]/g,
    "",
  );
}

function wrapExtensionHandlers(ext: any) {
  if (!ext || typeof ext !== "object") return;
  if (Array.isArray(ext)) {
    ext.forEach(wrapExtensionHandlers);
    return;
  }
  for (const phase of ["enter", "exit"]) {
    if (ext[phase] && typeof ext[phase] === "object") {
      for (const key of Object.keys(ext[phase])) {
        const orig = ext[phase][key];
        if (typeof orig === "function") {
          ext[phase][key] = function (this: any, ...args: any[]) {
            if (!this.getData) {
              this.getData = (k: string) => this.data[k];
              this.setData = (k: string, v: unknown) => {
                this.data[k] = v;
              };
            }
            return orig.apply(this, args);
          };
        }
      }
    }
  }
}

// Compatibility shim between remark-parse@11 (mdast-util-from-markdown@2)
// and remark-gfm@3 (mdast-util-gfm@2), which expects this.getData / this.setData
function remarkFromMarkdownCompat(this: any) {
  const data = this.data();
  if (data.fromMarkdownExtensions) {
    wrapExtensionHandlers(data.fromMarkdownExtensions);
  }
}

let cachedProcessor: any = null;

function getMarkdownProcessor() {
  if (!cachedProcessor) {
    cachedProcessor = unified()
      .use(remarkParse)
      .use(remarkGfm as any)
      .use(remarkMath)
      .use(remarkFromMarkdownCompat)
      .use(remarkRehype, { allowDangerousHtml: true })
      .use(rehypeSlug)
      .use(rehypeAutolinkHeadings, {
        behavior: "append",
        properties: {
          className: ["heading-anchor"],
          ariaHidden: "true",
          tabIndex: -1,
        },
        content: {
          type: "text",
          value: "#",
        },
      })
      .use(rehypeKatex)
      .use(rehypePrettyCode, {
        theme: {
          dark: "vitesse-dark",
          light: "vitesse-light",
        },
        onVisitLine(node: any) {
          if (node.children.length === 0) {
            node.children = [{ type: "text", value: " " }];
          }
        },
      })
      .use(rehypeStringify, { allowDangerousHtml: true })
      .freeze();
  }
  return cachedProcessor;
}

async function renderMarkdownToHtml(markdown: string): Promise<string> {
  const file = await getMarkdownProcessor().process(markdown);
  return String(file);
}

async function renderCodeToHtml(
  code: string,
  language: string,
): Promise<string> {
  const fenced = `\`\`\`${language}\n${code.replace(/\n$/, "")}\n\`\`\``;
  return renderMarkdownToHtml(fenced);
}

async function parseOutput(
  output: RawNotebookOutput,
): Promise<RenderedNotebookOutput> {
  if (output.output_type === "stream") {
    return {
      outputType: "stream",
      streamName: output.name || "stdout",
      text: stripAnsi(joinSource(output.text)),
    };
  }

  if (output.output_type === "error") {
    const tb = (output.traceback || []).map(stripAnsi).join("\n");
    return {
      outputType: "error",
      ename: output.ename || "Error",
      evalue: output.evalue || "",
      traceback: tb,
    };
  }

  // display_data or execute_result
  const data = output.data || {};
  const result: RenderedNotebookOutput = {
    outputType: output.output_type,
    executionCount: output.execution_count ?? null,
  };

  if (data["image/svg+xml"]) {
    result.svg = joinSource(data["image/svg+xml"] as string | string[]);
  }
  if (data["image/png"]) {
    result.imageMime = "image/png";
    result.imageData = joinSource(data["image/png"] as string | string[]).trim();
  } else if (data["image/jpeg"]) {
    result.imageMime = "image/jpeg";
    result.imageData = joinSource(
      data["image/jpeg"] as string | string[],
    ).trim();
  } else if (data["image/webp"]) {
    result.imageMime = "image/webp";
    result.imageData = joinSource(
      data["image/webp"] as string | string[],
    ).trim();
  }

  if (data["text/html"]) {
    result.html = joinSource(data["text/html"] as string | string[]);
  } else if (data["text/markdown"]) {
    const md = joinSource(data["text/markdown"] as string | string[]);
    if (md.trim()) {
      result.markdownHtml = await renderMarkdownToHtml(md);
    }
  }

  if (data["application/json"]) {
    result.json = JSON.stringify(data["application/json"], null, 2);
  }

  if (data["text/plain"]) {
    result.text = stripAnsi(
      joinSource(data["text/plain"] as string | string[]),
    );
  }

  return result;
}

function extractNotebookMetadata(
  nb: RawNotebook,
  slugAsParams: string,
  filePath: string,
): {
  title: string;
  publishedAt: string;
  summary: string;
  duration: string;
  subject: string;
  firstCellCleanedSource?: string;
} {
  let frontmatterData: Record<string, any> = {};
  let firstCellCleanedSource: string | undefined = undefined;

  // Extract metadata strictly from the top markdown cell's YAML frontmatter (--- ... ---)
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

  let totalWords = 0;
  nb.cells.forEach((cell, idx) => {
    const src =
      idx === 0 && firstCellCleanedSource !== undefined
        ? firstCellCleanedSource
        : joinSource(cell.source);
    totalWords += src.split(/\s+/).filter(Boolean).length;
  });

  const stat = fs.statSync(filePath);
  const rawDate =
    frontmatterData.publishedAt ||
    frontmatterData.date ||
    stat.mtime.toISOString().split("T")[0];

  const publishedAt =
    rawDate instanceof Date
      ? rawDate.toISOString().split("T")[0]
      : String(rawDate);

  const humanizedSlug = slugAsParams
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  const title = frontmatterData.title || humanizedSlug;

  const summary =
    frontmatterData.summary || frontmatterData.description || title;

  const estimatedMinutes = Math.max(1, Math.ceil(totalWords / 180));
  const duration = frontmatterData.duration || `${estimatedMinutes}min`;

  const subject = frontmatterData.subject || "General";

  return {
    title,
    publishedAt,
    summary,
    duration,
    subject,
    firstCellCleanedSource,
  };
}

const ipynbParseCache = new Map<string, Promise<NoteItem>>();

export async function parseIpynbFile(
  filePath: string,
  includeRenderedCells = false,
  section: "research" | "notes" = "research",
): Promise<NoteItem> {
  const stat = fs.statSync(filePath);
  const cacheKey = `${filePath}:${stat.mtimeMs}:${includeRenderedCells}:${section}`;
  const cached = ipynbParseCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  const parsePromise = (async (): Promise<NoteItem> => {
    const slugAsParams = path.basename(filePath, ".ipynb");
    const rawJson = fs.readFileSync(filePath, "utf-8");
    const nb: RawNotebook = JSON.parse(rawJson);

    const language =
      nb.metadata?.language_info?.name ||
      nb.metadata?.kernelspec?.language ||
      "python";
    const kernelName =
      nb.metadata?.kernelspec?.display_name ||
      nb.metadata?.kernelspec?.name ||
      "Python 3";

    const {
      title,
      publishedAt,
      summary,
      duration,
      subject,
      firstCellCleanedSource,
    } = extractNotebookMetadata(nb, slugAsParams, filePath);

    const markdownSegments: string[] = [];
    const nonEmptyCells: {
      index: number;
      cell: RawNotebookCell;
      rawSource: string;
    }[] = [];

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
      } else if (cell.cell_type === "code" && cell.outputs) {
        for (const out of cell.outputs) {
          if (
            (out.output_type === "display_data" ||
              out.output_type === "execute_result") &&
            out.data &&
            !out.data["text/html"] &&
            out.data["text/markdown"]
          ) {
            const md = joinSource(
              out.data["text/markdown"] as string | string[],
            );
            if (md.trim()) {
              markdownSegments.push(md);
            }
          }
        }
      }

      nonEmptyCells.push({ index: i, cell, rawSource });
    }

    let renderedCells: RenderedNotebookCell[] | undefined = undefined;

    if (includeRenderedCells) {
      renderedCells = await Promise.all(
        nonEmptyCells.map(async ({ index, cell, rawSource }) => {
          let renderedHtml = "";
          if (cell.cell_type === "markdown") {
            renderedHtml = await renderMarkdownToHtml(rawSource);
          } else if (cell.cell_type === "code") {
            renderedHtml = await renderCodeToHtml(rawSource, language);
          } else {
            renderedHtml = `<pre class="p-4 text-sm font-mono">${rawSource}</pre>`;
          }

          const outputs = await Promise.all(
            (cell.outputs || []).map(parseOutput),
          );

          return {
            id: `cell-${index}`,
            cellType: cell.cell_type,
            rawSource: cell.cell_type === "code" ? rawSource : "",
            renderedHtml,
            executionCount: cell.execution_count ?? null,
            language,
            outputs,
          };
        }),
      );
    }

    return {
      id: `ipynb-${section}-${slugAsParams}`,
      title,
      publishedAt,
      summary,
      duration,
      subject,
      slug: `/${section}/${slugAsParams}`,
      slugAsParams,
      format: "ipynb",
      rawMarkdownForToc: markdownSegments.join("\n\n"),
      language,
      kernelName,
      cells: renderedCells,
    };
  })();

  ipynbParseCache.set(cacheKey, parsePromise);
  return parsePromise;
}

export async function getAllResearchItems(): Promise<ResearchItem[]> {
  const ipynbItems: ResearchItem[] = [];

  if (fs.existsSync(RESEARCH_DIR)) {
    const entries = fs.readdirSync(RESEARCH_DIR);
    const ipynbFiles = entries.filter((f) => f.endsWith(".ipynb"));

    const parsed = await Promise.all(
      ipynbFiles.map((file) =>
        parseIpynbFile(path.join(RESEARCH_DIR, file), false, "research"),
      ),
    );
    ipynbItems.push(...parsed);
  }

  const seenSlugs = new Set(ipynbItems.map((item) => item.slugAsParams));

  const mdxItems: ResearchItem[] = (allResearch || [])
    .filter((doc) => !seenSlugs.has(doc.slugAsParams))
    .map((doc) => ({
      id: doc._id,
      title: doc.title,
      publishedAt: doc.publishedAt,
      summary: doc.summary,
      duration: doc.duration,
      slug: doc.slug,
      slugAsParams: doc.slugAsParams,
      format: "mdx" as const,
      rawMarkdownForToc: doc.body.raw,
      mdxCode: doc.body.code,
    }));

  return [...ipynbItems, ...mdxItems].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export async function getResearchBySlug(
  slug: string,
  includeRenderedCells = true,
): Promise<ResearchItem | null> {
  const ipynbPath = path.join(RESEARCH_DIR, `${slug}.ipynb`);
  if (fs.existsSync(ipynbPath)) {
    return parseIpynbFile(ipynbPath, includeRenderedCells, "research");
  }

  const mdxDoc = (allResearch || []).find((doc) => doc.slugAsParams === slug);
  if (mdxDoc) {
    return {
      id: mdxDoc._id,
      title: mdxDoc.title,
      publishedAt: mdxDoc.publishedAt,
      summary: mdxDoc.summary,
      duration: mdxDoc.duration,
      slug: mdxDoc.slug,
      slugAsParams: mdxDoc.slugAsParams,
      format: "mdx",
      rawMarkdownForToc: mdxDoc.body.raw,
      mdxCode: mdxDoc.body.code,
    };
  }

  return null;
}

export async function getAllNoteItems(): Promise<NoteItem[]> {
  const ipynbItems: NoteItem[] = [];

  if (fs.existsSync(NOTES_DIR)) {
    const entries = fs.readdirSync(NOTES_DIR);
    const ipynbFiles = entries.filter((f) => f.endsWith(".ipynb"));

    const parsed = await Promise.all(
      ipynbFiles.map((file) =>
        parseIpynbFile(path.join(NOTES_DIR, file), false, "notes"),
      ),
    );
    ipynbItems.push(...parsed);
  }

  const seenSlugs = new Set(ipynbItems.map((item) => item.slugAsParams));

  const mdxItems: NoteItem[] = (allNotes || [])
    .filter((doc) => !seenSlugs.has(doc.slugAsParams))
    .map((doc) => ({
      id: doc._id,
      title: doc.title,
      publishedAt: doc.publishedAt,
      summary: doc.summary,
      duration: doc.duration,
      subject: doc.subject,
      slug: doc.slug,
      slugAsParams: doc.slugAsParams,
      format: "mdx" as const,
      rawMarkdownForToc: doc.body.raw,
      mdxCode: doc.body.code,
    }));

  return [...ipynbItems, ...mdxItems].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export async function getNoteBySlug(
  slug: string,
  includeRenderedCells = true,
): Promise<NoteItem | null> {
  const ipynbPath = path.join(NOTES_DIR, `${slug}.ipynb`);
  if (fs.existsSync(ipynbPath)) {
    return parseIpynbFile(ipynbPath, includeRenderedCells, "notes");
  }

  const mdxDoc = (allNotes || []).find((doc) => doc.slugAsParams === slug);
  if (mdxDoc) {
    return {
      id: mdxDoc._id,
      title: mdxDoc.title,
      publishedAt: mdxDoc.publishedAt,
      summary: mdxDoc.summary,
      duration: mdxDoc.duration,
      subject: mdxDoc.subject,
      slug: mdxDoc.slug,
      slugAsParams: mdxDoc.slugAsParams,
      format: "mdx",
      rawMarkdownForToc: mdxDoc.body.raw,
      mdxCode: mdxDoc.body.code,
    };
  }

  return null;
}
