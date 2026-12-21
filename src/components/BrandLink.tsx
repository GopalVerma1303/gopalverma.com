//@ts-nocheck

import React from "react";
import Link from "next/link";
import Image from "@/components/SmartImage";
import { brandsData } from "@/data/brands";

type BrandLinkProps = {
  id: string;
};

const BrandLink: React.FC<BrandLinkProps> = ({ id }) => {
  const brand = brandsData.find((item) => Object.keys(item)[0] === id);

  if (!brand) {
    return null;
  }

  const { name, link, logo } = brand[id];

  return (
    <Link
      href={link}
      target="_blank"
      className="inline-flex items-center align-middle gap-[5px] font-roboto rounded-sm px-[6px] text-muted-foreground/80 hover:text-muted-foreground !border-none bg-foreground/[6%] hover:bg-foreground/[10%] my-[2px]"
    >
      <span className="relative flex size-[18px] shrink-0 overflow-hidden justify-center items-center rounded-sm">
        <Image
          src={logo.startsWith("/") ? logo : `/${logo}`}
          alt={`${name} logo`}
          width={18}
          height={18}
          className="aspect-square h-full w-full object-cover"
        />
      </span>
      <span className="inline-block">{name}</span>
    </Link>
  );
};

export default BrandLink;
