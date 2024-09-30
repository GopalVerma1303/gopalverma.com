//@ts-nocheck

import React from "react";
import Link from "next/link";
import { Avatar, AvatarImage } from "./ui/avatar";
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
      <Avatar className="size-[18px] flex justify-center items-center rounded-sm">
        <AvatarImage src={logo} alt={`${name} logo`} />
      </Avatar>
      <span className="inline-block">{name}</span>
    </Link>
  );
};

export default BrandLink;
