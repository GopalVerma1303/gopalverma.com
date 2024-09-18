import fs from "fs";
import matter from "gray-matter";
import path from "path";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

type Metadata = {
  title: string;
  publishedAt: string;
  summary: string;
  image?: string;
};

type Post = {
  metadata: Metadata;
  slug: string;
  source: string;
};

function getMDXFiles(dir: string) {
  return fs.readdirSync(dir).filter((file) => path.extname(file) === ".mdx");
}

export async function markdownToHTML(markdown: string) {
  const p = await unified()
    .use(remarkParse)
    .use(remarkRehype)
    .use(rehypePrettyCode, {
      theme: {
        light: "min-light",
        dark: "min-dark",
      },
      keepBackground: false,
    })
    .use(rehypeStringify)
    .process(markdown);
  return p.toString();
}

export async function getPost(slug: string, dir: string): Promise<Post> {
  const filePath = path.join(`${dir}`, `${slug}.mdx`);
  const source = fs.readFileSync(filePath, "utf-8");
  const { content: rawContent, data: metadata } = matter(source);
  const content = await markdownToHTML(rawContent);
  return {
    source: content,
    metadata: metadata as Metadata,
    slug,
  };
}

export async function getBlogPost(slug: string, dir: string): Promise<Post> {
  const filePath = path.join(`content/blogs`, `${slug}.mdx`);
  const source = fs.readFileSync(filePath, "utf-8");
  const { content: rawContent, data: metadata } = matter(source);
  const content = await markdownToHTML(rawContent);
  return {
    source: content,
    metadata: metadata as Metadata,
    slug,
  };
}

export async function getNotePost(slug: string, dir: string): Promise<Post> {
  const filePath = path.join(`content/notes`, `${slug}.mdx`);
  const source = fs.readFileSync(filePath, "utf-8");
  const { content: rawContent, data: metadata } = matter(source);
  const content = await markdownToHTML(rawContent);
  return {
    source: content,
    metadata: metadata as Metadata,
    slug,
  };
}

async function getAllPosts(dir: string): Promise<Post[]> {
  let mdxFiles = getMDXFiles(dir);
  return Promise.all(
    mdxFiles.map(async (file) => {
      let slug = path.basename(file, path.extname(file));
      return getPost(slug, dir);
    }),
  );
}

export async function getBlogPosts(): Promise<Post[]> {
  return getAllPosts(path.join(process.cwd(), "content/blogs"));
}

export async function getNotePosts(): Promise<Post[]> {
  return getAllPosts(path.join(process.cwd(), "content/notes"));
}

export async function getAllContent(): Promise<{
  blogs: Post[];
  notes: Post[];
}> {
  const [blogs, notes] = await Promise.all([getBlogPosts(), getNotePosts()]);
  return { blogs, notes };
}
