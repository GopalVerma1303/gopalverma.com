//@ts-nocheck

import type { FeedOptions, Item } from "feed";
import { dirname } from "node:path";
import { Feed } from "feed";
import fs from "fs-extra";
import MarkdownIt from "markdown-it";
import { allBlogs } from "contentlayer/generated";
import { getAllResearchItems, getAllNoteItems } from "../lib/ipynb";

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

async function run() {
  await buildRSS();
}

async function buildRSS() {
  const options = {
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

  const blogPosts = allBlogs.map((post) => ({
    ...post,
    content: markdown.render(post.body.raw),
    link: `${DOMAIN}/diary/blogs/${post.slugAsParams}`,
    date: new Date(post.publishedAt),
  }));

  const noteItems = await getAllNoteItems();
  const notePosts = noteItems.map((note) => ({
    ...note,
    content: markdown.render(note.rawMarkdownForToc || note.summary),
    link: `${DOMAIN}/diary/notes/${note.slugAsParams}`,
    date: new Date(note.publishedAt),
  }));

  const researchItems = await getAllResearchItems();
  const researchPosts = researchItems.map((research) => ({
    ...research,
    content: markdown.render(research.rawMarkdownForToc || research.summary),
    link: `${DOMAIN}/diary/research/${research.slugAsParams}`,
    date: new Date(research.publishedAt),
  }));

  const allPosts = [...blogPosts, ...notePosts, ...researchPosts]
    .filter((post) => post.publishedAt) // Only include published posts
    .sort((a, b) => b.date.getTime() - a.date.getTime());

  await writeFeed("feed", options, allPosts);
}

async function writeFeed(name: string, options: FeedOptions, items: Item[]) {
  options.author = AUTHOR;
  options.image = `${DOMAIN}/og.jpg`; // Replace with your actual OG image path
  options.favicon = `${DOMAIN}/favicon.ico`; // Replace with your actual favicon path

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
    });
  });

  await fs.ensureDir(dirname(`./public/${name}`));
  await fs.writeFile(`./public/${name}.xml`, feed.rss2(), "utf-8");
  await fs.writeFile(`./public/${name}.atom`, feed.atom1(), "utf-8");
  await fs.writeFile(`./public/${name}.json`, feed.json1(), "utf-8");
}

run();
