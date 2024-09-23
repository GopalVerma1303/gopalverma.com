import React from "react";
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
