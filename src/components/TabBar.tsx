"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function TabBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTab = searchParams.get("tab") || "blog";

  const handleTabChange = (tab: any) => {
    router.push(`?tab=${tab}`);
  };

  return (
    <div className="flex space-x-4">
      <button onClick={() => handleTabChange("blogs")}>
        <h1
          className={`font-medium text-2xl mb-8 tracking-tighter cursor-pointer ${
            activeTab === "blogs"
              ? "text-primary"
              : "text-muted-foreground hover:text-primary transition-colors"
          }`}
        >
          Blogs
        </h1>
      </button>
      <button onClick={() => handleTabChange("notes")}>
        <h1
          className={`font-medium text-2xl mb-8 tracking-tighter cursor-pointer ${
            activeTab === "notes"
              ? "text-primary"
              : "text-muted-foreground hover:text-primary transition-colors"
          }`}
        >
          Notes
        </h1>
      </button>
    </div>
  );
}
