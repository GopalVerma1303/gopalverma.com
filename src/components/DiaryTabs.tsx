//@ts-nocheck
import React from "react";
import Link from "next/link";
import { headers } from "next/headers";

interface LinkItemProps {
  href: string;
  label: string;
  isActive: boolean;
}

const LinkItem: React.FC<LinkItemProps> = ({
  href,
  label,
  isActive,
}: LinkItemProps) => {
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
  const headersList = headers();
  const pathname = headersList.get("x-invoke-path") || "";
  const activeTab = pathname.includes("blogs") ? "blogs" : "notes";

  // Determine if the tabs should be displayed
  const showTabs = pathname === "/diary/blogs" || pathname === "/diary/notes";

  if (!showTabs) {
    return null;
  }

  return (
    <nav className="flex md:flex-row flex-col gap-x-4 mb-16 ">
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
    </nav>
  );
}
