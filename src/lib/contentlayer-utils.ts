import { allBlogs, allNotes, allPages } from "../../.contentlayer/generated";

export const getAllBlogs = () =>
  allBlogs.sort((a, b) => b.date.localeCompare(a.date));
export const getAllNotes = () =>
  allNotes.sort((a, b) => b.date.localeCompare(a.date));
export const getPage = (slug: string) =>
  allPages.find((page) => page.url === `/${slug}`);
