"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ModeToggle } from "@/components/mode-toggle";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import BlurFade from "@/components/magicui/blur-fade";
import {
  ArrowUpIcon,
  LightbulbIcon,
  RssIcon,
  Notebook,
  Film,
  Cog,
  MessageSquare,
} from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";
import { FiGithub } from "react-icons/fi";

const NAV_ITEMS = [
  { href: "/diary/blogs", label: "Diary", icon: Notebook },
  { href: "/project", label: "Projects", icon: LightbulbIcon },
  { href: "/arts", label: "Arts", icon: Film },
  { href: "/gears", label: "Gears", icon: Cog },
  { href: "/chat", label: "Chat", icon: MessageSquare },
];

const SOCIAL_LINKS = [
  {
    href: "https://twitter.com/yourusername",
    label: "Twitter",
    icon: FaXTwitter,
  },
  {
    href: "https://github.com/yourusername",
    label: "GitHub",
    icon: FiGithub,
  },
  { href: "/feed.xml", label: "RSS", icon: RssIcon },
];

export default function Navbar() {
  const [scroll, setScroll] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScroll(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Link href="/" className="xl:fixed absolute top-[26.5px] left-6 z-50">
        <Avatar className="size-8 border rounded-full bg-foreground">
          <BlurFade duration={0.3} yOffset={0}>
            <AvatarImage alt={"Gopal Verma"} src={"/me-icon.png"} />
            {/* <AvatarFallback>{"GV"}</AvatarFallback> */}
          </BlurFade>
        </Avatar>
      </Link>

      <header className="absolute top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-sm ">
        <nav className="mx-auto px-6 py-6 flex justify-between items-center">
          <div className="flex items-center w-full justify-end">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  buttonVariants({ variant: "ghost" }),
                  pathname === item.href
                    ? "text-primary"
                    : "text-muted-foreground",
                  "hidden md:inline-flex text-md",
                )}
              >
                {item.label}
              </Link>
            ))}
            {NAV_ITEMS.map(
              (item) =>
                item.icon && (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "icon" }),
                      pathname === item.href
                        ? "text-primary"
                        : "text-muted-foreground",
                      "md:hidden",
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                  </Link>
                ),
            )}
            {SOCIAL_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  buttonVariants({ variant: "ghost" }),
                  pathname === item.href
                    ? "text-primary"
                    : "text-muted-foreground",
                  "hidden md:inline-flex text-md",
                )}
              >
                <item.icon className="h-5 w-5" />
              </Link>
            ))}
            <ModeToggle />
          </div>
        </nav>
      </header>
      <button
        onClick={toTop}
        className={cn(
          buttonVariants({ variant: "secondary", size: "icon" }),
          "fixed right-4 bottom-4 z-50 transition-opacity duration-300",
          scroll > 300 ? "opacity-100" : "opacity-0 pointer-events-none",
        )}
        aria-label="Scroll to top"
      >
        <ArrowUpIcon className="h-5 w-5" />
      </button>
    </>
  );
}
