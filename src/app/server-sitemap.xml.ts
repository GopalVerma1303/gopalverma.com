import { MetadataRoute } from "next";
import { allBlogs } from "contentlayer/generated";
import { getAllResearchItems, getAllNoteItems } from "@/lib/ipynb";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogs = allBlogs.map((post) => ({
    url: `https://gopalverma.com/diary/${post.slug.replace(/^\//, "")}`,
    lastModified: post.publishedAt,
  }));

  const researchItems = await getAllResearchItems();
  const research = researchItems.map((post) => ({
    url: `https://gopalverma.com/diary/${post.slug.replace(/^\//, "")}`,
    lastModified: post.publishedAt,
  }));

  const noteItems = await getAllNoteItems();
  const notes = noteItems.map((note) => ({
    url: `https://gopalverma.com/diary/${note.slug.replace(/^\//, "")}`,
    lastModified: note.publishedAt,
  }));

  const routes = ["", "/diary/blogs", "/diary/research", "/diary/notes"].map(
    (route) => ({
      url: `https://gopalverma.com${route}`,
      lastModified: new Date().toISOString(),
    }),
  );

  return [...routes, ...blogs, ...research, ...notes];
}
