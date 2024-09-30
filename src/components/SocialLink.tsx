import React from "react";
import Link from "next/link";
import { socials } from "@/data/socials";

interface SocialLinkProps {
  id: keyof typeof socials;
}

const SocialLink: React.FC<SocialLinkProps> = ({ id }) => {
  const { link, icon: Icon } = socials[id];

  return (
    <Link
      href={link}
      className="flex items-center space-x-1 prose-like-link w-fit"
    >
      <Icon />
      <span className="capitalize">{id}</span>
    </Link>
  );
};

export default SocialLink;
