import React from "react";
import Link from "next/link";
import { Avatar, AvatarImage } from "./ui/avatar";

type BrandLinkProps = {
  name: string;
  link: string;
  logo: string;
};

const BrandLink: React.FC<BrandLinkProps> = ({ name, link, logo }) => {
  return (
    <Link
      href={link}
      target="_blank"
      className="inline-flex items-center align-middle gap-[5px] font-roboto rounded-sm px-[6px] dark:bg-white/5 dark:hover:bg-white/10 bg-black/10 hover:bg-black/15 text-muted-foreground hover:text-foreground !border-none"
    >
      <Avatar className="size-5 flex justify-center items-center rounded-sm">
        <AvatarImage src={logo} />
      </Avatar>
      <span className="inline-block">{name}</span>
    </Link>
  );
};

export default BrandLink;
