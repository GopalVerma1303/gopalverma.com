"use client";

import { usePathname } from "next/navigation";

export default function GoBackLink() {
  const pathname = usePathname();
  if (pathname === "/") {
    return null;
  }
  return (
    <button
      onClick={() => window.history.back()}
      className="text-muted-foreground/50 flex items-center"
    >
      <span className="font-semibold font-mono gap-2 flex justify-center items-center">
        &gt;{" "}
        <span className="text-muted-foreground/50 hover:text-muted-foreground transition-colors duration-500 prose-like-link">
          {" "}
          cd ..
        </span>
      </span>
    </button>
  );
}
