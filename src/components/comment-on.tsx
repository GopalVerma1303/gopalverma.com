"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

export default function CommentOn() {
  const pathname = usePathname();

  // Check if the current page is a blog post, research or note
  const isCommentablePage =
    pathname.startsWith("/diary/blogs/") ||
    pathname.startsWith("/diary/researches/") ||
    pathname.startsWith("/diary/notes/");

  if (!isCommentablePage) {
    return null;
  }

  const getTwitterCommentUrl = () => {
    const twitterHandle = "@bettercallgopal";
    const currentUrl = `https://gopalverma.com${pathname}`; // Replace with your actual domain
    const tweetText = `Reading ${twitterHandle}'s ${currentUrl}\n\nI think...`;
    return `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
  };
  return (
    <div className="flex items-center">
      <span className="font-medium gap-1 flex">
        <span className="text-muted-foreground">
          <span className="font-mono">&gt; </span>Comment on
        </span>
        <Link
          href={getTwitterCommentUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="prose-like-link"
        >
          X (Twitter)
        </Link>
      </span>
    </div>
  );
}
