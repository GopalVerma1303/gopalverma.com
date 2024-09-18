"use client";

import React from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function DiaryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<string | null>(null);

  useEffect(() => {
    if (pathname === "/diary") {
      router.push("/diary/blogs");
    } else {
      setActiveTab(pathname.includes("blogs") ? "blogs" : "notes");
      setIsLoading(false);
    }
  }, [pathname, router]);

  if (isLoading) {
    return null; // or a loading spinner
  }

  // Determine if the tabs should be displayed
  const showTabs = pathname === "/diary/blogs" || pathname === "/diary/notes";

  return (
    <div>
      {showTabs && (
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
      )}
      <main>{children}</main>
    </div>
  );
}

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
        className={`font-medium text-3xl tracking-tighter cursor-pointer transition-colors duration-200 ${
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
