import { MetadataRoute } from "next";
import { allBlogs, allNotes } from "contentlayer/generated";
import { getAllResearchItems } from "@/lib/ipynb";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogs = allBlogs.map((post) => ({
    url: `https://gopalverma.com/diary/${post.slug}`,
    lastModified: post.publishedAt,
  }));

  const researchItems = await getAllResearchItems();
  const researches = researchItems.map((post) => ({
    url: `https://gopalverma.com/diary/${post.slug}`,
    lastModified: post.publishedAt,
  }));

  const notes = allNotes.map((note) => ({
    url: `https://gopalverma.com/diary/${note.slug}`,
    lastModified: note.publishedAt,
  }));

  const routes = ["", "/diary/blogs", "/diary/researches", "/diary/notes"].map(
    (route) => ({
      url: `https://gopalverma.com${route}`,
      lastModified: new Date().toISOString(),
    }),
  );

  return [...routes, ...blogs, ...researches, ...notes];
}
