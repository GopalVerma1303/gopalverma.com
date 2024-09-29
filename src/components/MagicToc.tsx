import { useMemo } from "react";
import type { TableOfContents } from "@/lib/toc";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { HiOutlineMenuAlt1 } from "react-icons/hi";

const TableOfContentsClient = dynamic(
  () =>
    import("@/components/toc-client").then((mod) => mod.TableOfContentsClient),
  {
    ssr: false,
    loading: () => <div className="w-64 h-[calc(100vh-9rem)] bg-transparent" />,
  },
);

interface TocProps {
  toc: TableOfContents;
}

export function TableOfContents({ toc }: TocProps) {
  const refinedToc = useMemo(() => {
    if (!toc.items || toc.items.length === 0) {
      return toc;
    }

    const [linksInSteps, ...rest] = toc.items;

    if (linksInSteps.items && linksInSteps.items.length > 0) {
      return {
        items: [...linksInSteps.items, ...rest],
      };
    }

    return toc;
  }, [toc]);

  const itemIds = useMemo(
    () =>
      refinedToc.items
        ? refinedToc.items
            .flatMap((item) => [item.url, item?.items?.map((item) => item.url)])
            .flat()
            .filter(Boolean)
            .map((id) => id?.split("#")[1])
        : [],
    [refinedToc],
  ) as string[];

  if (!toc?.items) {
    return null;
  }

  return (
    <div className="relative">
      <Button
        size="icon"
        className="xl:fixed absolute -mt-10 xl:mt-0 xl:left-[31px] xl:top-20 z-50 border-none bg-transparent hover:bg-transparent transition-all duration-300 ease-in-out xl:mb-0 p-0 flex justify-start shadow-none xl:w-[300px] xl:h-full items-start rounded-none cursor-default"
        aria-label="Table of Contents"
      >
        <HiOutlineMenuAlt1 className="text-foreground/25 -ml-[2.5px] h-[23px] w-[23px] transition-all duration-300 ease-in-out" />
      </Button>
      <TableOfContentsClient toc={refinedToc} itemIds={itemIds} />
    </div>
  );
}
