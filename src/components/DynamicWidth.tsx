"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export default function DynamicWidth({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isWideWidthPage = pathname === "/projects" || pathname === "/spotlight";

  return (
    <div className={cn("mx-auto", isWideWidthPage ? "max-w-6xl" : "max-w-2xl")}>
      {children}
    </div>
  );
}
