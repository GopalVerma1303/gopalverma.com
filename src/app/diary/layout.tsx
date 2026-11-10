import React from "react";
import "katex/dist/katex.min.css";
import DiaryTabs from "@/components/DiaryTabs";

export default function DiaryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <DiaryTabs />
      <main>{children}</main>
    </div>
  );
}
