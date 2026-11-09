"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type TabType = "blogs" | "notes" | "research";

interface LinkItemProps {
  href: string;
  label: string;
  isActive: boolean;
}

const LinkItem: React.FC<LinkItemProps> = ({ href, label, isActive }) => {
  return (
    <Link href={href} className="w-fit">
      <p
        className={`font-medium text-3xl tracking-tight cursor-pointer transition-colors duration-200 ${
          isActive
            ? "text-primary"
            : "text-muted-foreground/40 hover:text-primary/50 transition-colors"
        }`}
      >
        {label}
      </p>
    </Link>
  );
};

export default function DiaryTabs() {
  const pathname = usePathname();

  // Show tabs only on main blog, notes, and research pages
  const showTabs =
    pathname === "/diary/blogs" ||
    pathname === "/diary/notes" ||
    pathname === "/diary/research";

  if (!showTabs) {
    return null;
  }

  const activeTab: TabType =
    pathname === "/diary/blogs"
      ? "blogs"
      : pathname === "/diary/research"
        ? "research"
        : "notes";

  return (
    <nav className="flex md:flex-row flex-col gap-x-4 mb-16">
      <LinkItem
        href="/diary/blogs"
        label="Blogs"
        isActive={activeTab === "blogs"}
      />
      <LinkItem
        href="/diary/notes"
        label="Notes"
        isActive={activeTab === "notes"}
      />
      <LinkItem
        href="/diary/research"
        label="Research"
        isActive={activeTab === "research"}
      />
    </nav>
  );
}
