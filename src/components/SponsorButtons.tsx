import Link from "next/link";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import {
  HiOutlineDocumentCheck,
  HiDocumentCheck,
  HiOutlineBolt,
  HiBolt,
} from "react-icons/hi2";
import { BsRocketTakeoff, BsRocketTakeoffFill } from "react-icons/bs";
import { cn } from "@/lib/utils";
import { brandsData } from "@/data/brands";

type ColorVariant =
  | "violet"
  | "indigo"
  | "blue"
  | "green"
  | "yellow"
  | "orange"
  | "rose";

interface SponsorButtonProps {
  href: string;
  variant?: ColorVariant;
  className?: string;
  label: string;
  icon?: React.ReactNode;
  hoverIcon?: React.ReactNode;
}

const colorVariants: Record<ColorVariant, string> = {
  violet:
    "hover:bg-violet-400/10 hover:text-violet-400 hover:border-violet-400/10",
  indigo:
    "hover:bg-indigo-400/10 hover:text-indigo-400 hover:border-indigo-400/10",
  blue: "hover:bg-blue-400/10 hover:text-blue-400 hover:border-blue-400/10",
  green: "hover:bg-green-400/10 hover:text-green-400 hover:border-green-400/10",
  yellow:
    "hover:bg-yellow-400/10 hover:text-yellow-400 hover:border-yellow-400/10",
  orange:
    "hover:bg-orange-400/10 hover:text-orange-400 hover:border-orange-400/10",
  rose: "hover:bg-rose-400/10 hover:text-rose-400 hover:border-rose-400/10",
};

function SponsorButton({
  href = "#",
  variant = "violet",
  className,
  label,
  icon = <FaRegHeart className="w-4 h-4 mr-2" />,
  hoverIcon = <FaHeart className="w-4 h-4 mr-2" />,
}: SponsorButtonProps) {
  return (
    <Link
      href={href}
      target="_blank"
      className={cn(
        "inline-flex items-center px-4 py-2 rounded-sm ",
        "bg-background text-muted-foreground/70 border border-border/80 w-fit group",
        colorVariants[variant],
        className,
      )}
    >
      <span className="group-hover:hidden">{icon}</span>
      <span className="hidden group-hover:inline">{hoverIcon}</span>
      {label}
    </Link>
  );
}

const ResumeButton: React.FC = () => {
  return (
    <SponsorButton
      href={
        "https://drive.google.com/file/d/1nDiJRSLt-4vzl0Ua-0IWoO0sr_ALGXHb/view?usp=sharing"
      }
      variant="blue"
      label="Get my Resume"
      icon={<HiOutlineDocumentCheck className="w-4 h-4 mr-1" />}
      hoverIcon={<HiDocumentCheck className="w-4 h-4 mr-1" />}
    />
  );
};

const StatsButton: React.FC = () => {
  return (
    <SponsorButton
      href="https://old.gopx.dev/stats"
      variant="yellow"
      label="Stats and Streaks"
      icon={<HiOutlineBolt className="w-4 h-4 mr-1" />}
      hoverIcon={<HiBolt className="w-4 h-4 mr-1" />}
    />
  );
};

const RecentPrs: React.FC = () => {
  return (
    <SponsorButton
      href={`https://github.com/search?q=author%3AGopalVerma1303+is%3Apr+is%3Apublic+sort%3Aupdated-desc++&type=pullrequests&state=closed&s=created&o=desc`}
      variant="rose"
      label="Recent PRs"
      icon=<BsRocketTakeoff className="w-4 h-4 mr-1" />
      hoverIcon=<BsRocketTakeoffFill className="w-4 h-4 mr-1" />
    />
  );
};

interface HomeSponsorButtonsProps {
  variant?: ColorVariant;
}

const HomeSponsorButtons = ({}: HomeSponsorButtonsProps) => {
  return (
    <div className="mt-6 flex-wrap flex gap-2">
      <RecentPrs />
      <StatsButton />
      <ResumeButton />
    </div>
  );
};

export { SponsorButton, HomeSponsorButtons };
