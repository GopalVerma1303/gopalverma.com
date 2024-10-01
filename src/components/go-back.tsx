"use client";

import { usePathname } from "next/navigation";

export default function GoBackLink() {
  const pathname = usePathname();
  if (pathname === "/") {
    return null;
  }
  return (
    <button onClick={() => window.history.back()} className="flex items-center">
      <span className="font-medium font-mono gap-2 flex justify-center items-center">
        <span className="text-muted-foreground">&gt; </span>
        <span className="prose-like-link"> cd ..</span>
      </span>
    </button>
  );
}
