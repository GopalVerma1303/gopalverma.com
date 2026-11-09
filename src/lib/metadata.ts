import { Metadata } from "next";
import { env } from "@/env.mjs";

type PageType =
  | "blogs"
  | "researches"
  | "notes"
  | "gears"
  | "projects"
  | "arts"
  | "chat"
  | "directory"
  | "home";

export function generatePageMetadata(
  title: string,
  description: string,
  type: PageType,
): Metadata {
  const url = env.NEXT_PUBLIC_APP_URL;

  const ogUrl = new URL(`${url}/api/og`);
  ogUrl.searchParams.set("title", title);
  ogUrl.searchParams.set("description", description);
  ogUrl.searchParams.set("siteName", "gopalverma.com");

  const pageUrl =
    type === "blogs" || type === "notes" || type === "researches"
      ? `${url}/diary/${type}`
      : `${url}/${type}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: pageUrl,
      images: [
        {
          url: ogUrl.toString(),
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogUrl.toString()],
    },
  };
}

export function generateMetadata(
  title: string,
  description: string,
  type: "blogs" | "notes" | "researches",
  slug: string,
): Metadata {
  const url = env.NEXT_PUBLIC_APP_URL;

  const ogUrl = new URL(`${url}/api/og`);
  ogUrl.searchParams.set("title", title);
  ogUrl.searchParams.set("description", description);
  ogUrl.searchParams.set("siteName", "gopalverma.com");

  const fullSlug = `diary/${type}/${slug}`;

  return {
    title: `${title}`,
    description,
    openGraph: {
      title,
      description,
      url: `${url}/${fullSlug}`,
      images: [
        {
          url: ogUrl.toString(),
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogUrl.toString()],
    },
  };
}
