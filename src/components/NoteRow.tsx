//@ts-nocheck

import Link from "next/link";
import { format, parseISO } from "date-fns";

// @ts-ignore
export default function NoteRow({ page, index }) {
  const formattedDate = format(parseISO(page.publishedAt), "MMM dd, yyyy");

  return (
    <div
      className="slide-enter"
      style={{
        "--enter-stage": index,
        "--enter-step": "60ms",
      }}
    >
      <Link
        href={`/diary/${page.slug}`}
        className="group flex flex-col md:flex-row items-start md:items-center gap-[4px] md:gap-[12px] w-full opacity-70 hover:opacity-100 transition-opacity duration-300 ease-in-out"
      >
        <div className="flex gap-[5px] items-center">
          <p className="text-lg ">{page.title}</p>
        </div>
        <div className="flex gap-[8px] items-center flex-shrink-0">
          <p className="opacity-50 text-sm">{formattedDate}</p>
          <p className="opacity-50 text-sm">&middot;</p>
          <p className="opacity-50 text-sm">{page.duration}</p>
        </div>
      </Link>
    </div>
  );
}
