"use client";

import { usePathname } from "next/navigation";
import BlurFade from "./magicui/blur-fade";

export default function GoBackLink() {
  const pathname = usePathname();

  if (pathname === "/") {
    return null;
  }

  return (
    <BlurFade delay={0.4}>
      <button
        onClick={() => window.history.back()}
        className="text-muted-foreground/50 text-lg flex justify-center items-center mt-8"
      >
        <span className="font-semibold font-mono gap-2 flex justify-center items-center">
          &gt;{" "}
          <span className="text-muted-foreground/70 hover:underline">
            {" "}
            cd ..
          </span>
        </span>
      </button>
    </BlurFade>
  );
}
