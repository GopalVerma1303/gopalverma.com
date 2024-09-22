"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export default function DynamicWidth({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isProjectsPage = pathname === "/projects";

  return (
    <div className={cn("mx-auto", isProjectsPage ? "max-w-5xl" : "max-w-2xl")}>
      {children}
    </div>
  );
}
