import { Metadata } from "next";
import { env } from "@/env.mjs";

export function generateMetadata(
  title: string,
  description: string,
  type: "blogs" | "notes",
  slug: string,
): Metadata {
  const url = env.NEXT_PUBLIC_APP_URL;

  const ogUrl = new URL(`${url}/api/og`);
  ogUrl.searchParams.set("title", title);
  ogUrl.searchParams.set("description", description);
  ogUrl.searchParams.set("siteName", "gopx.dev");

  const fullSlug = `diary/${type}/${slug}`;

  return {
    title: `${title} | gopx.dev`,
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
