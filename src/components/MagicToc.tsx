import { useMemo } from "react";
import type { TableOfContents } from "@/lib/toc";
import { TableOfContentsClient } from "@/components/toc-client";

interface TocProps {
  toc: TableOfContents;
}

export function TableOfContents({ toc }: TocProps) {
  const refinedToc = useMemo(() => {
    if (!toc.items || toc.items.length === 0) {
      return toc;
    }

    const [linksInSteps, ...rest] = toc.items;

    if (
      !linksInSteps.title &&
      !linksInSteps.url &&
      linksInSteps.items &&
      linksInSteps.items.length > 0
    ) {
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
  return <TableOfContentsClient toc={refinedToc} itemIds={itemIds} />;
}
