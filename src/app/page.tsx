//@ts-nocheck
import { HackathonCard } from "@/components/hackathon-card";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { ProjectCard } from "@/components/project-card";
import { ResumeCard } from "@/components/resume-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { RiTwitterXLine } from "react-icons/ri";
import {
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaReddit,
  FaLinkedin,
  FaQuora,
  FaPinterest,
  FaDiscord,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";
import Timeline from "@/components/Timeline";
import { BsTwitter } from "react-icons/bs";
import { DATA } from "@/data/resume";
import Link from "next/link";
import Markdown from "react-markdown";
import BrandLink from "@/components/BrandLink";

const BLUR_FADE_DELAY = 0.04;

export const metadata = {
  title: "Gopal Verma",
};

export default function Page() {
  return (
    <main className="flex flex-col min-h-[100dvh] space-y-6">
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 flex justify-between items-center">
            <div className="flex-col flex flex-1 space-y-9">
              <h1 className="text-4xl scroll-m-20 font-extrabold tracking-tight">
                {DATA.name}
              </h1>
              {/* <BlurFadeText */}
              {/*   delay={BLUR_FADE_DELAY} */}
              {/*   className="text-4xl font-extrabold tracking-tight" */}
              {/*   yOffset={8} */}
              {/*   text={`${DATA.name}`} */}
              {/* /> */}
              <BlurFade delay={BLUR_FADE_DELAY * 2}>
                <Markdown className="prose max-w-full text-pretty font-sans text-muted-foreground dark:prose-invert">
                  {DATA.mdDescription}
                </Markdown>
              </BlurFade>
            </div>
          </div>
        </div>
      </section>
      <section id="current">
        <BlurFade delay={BLUR_FADE_DELAY * 3}>
          <div className="prose max-w-full text-pretty font-sans text-muted-foreground dark:prose-invert flex flex-col gap-1">
            {DATA["current"].map((item, index) => (
              <div key={index} className="flex flex-wrap items-center">
                <span className="mr-1 ">{item.message}</span>
                <div className="flex flex-wrap gap-1">
                  {item.brands.map((brand, brandIndex) => (
                    <BrandLink
                      key={brandIndex}
                      name={brand.name}
                      link={brand.link}
                      logo={brand.logo}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </BlurFade>
      </section>

      <section id="about-projects">
        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <Markdown className="prose max-w-full text-pretty font-sans text-muted-foreground dark:prose-invert">
            {DATA["about-projects"]}
          </Markdown>
        </BlurFade>
      </section>
      <section id="about-diary">
        <BlurFade delay={BLUR_FADE_DELAY * 5}>
          <Markdown className="prose max-w-full text-pretty font-sans text-muted-foreground dark:prose-invert">
            {DATA["about-diary"]}
          </Markdown>
        </BlurFade>
      </section>
      <section id="about-hobbies">
        <BlurFade delay={BLUR_FADE_DELAY * 6}>
          <Markdown className="prose max-w-full text-pretty font-sans text-muted-foreground dark:prose-invert">
            {DATA["about-hobbies"]}
          </Markdown>
        </BlurFade>
      </section>

      <section id="about-gears">
        <BlurFade delay={BLUR_FADE_DELAY * 7}>
          <Markdown className="prose max-w-full text-pretty font-sans text-muted-foreground dark:prose-invert">
            {DATA["about-gears"]}
          </Markdown>
        </BlurFade>
      </section>

      <section id="separator">
        <BlurFade delay={BLUR_FADE_DELAY * 8}>
          <div className="flex justify-center">
            <hr className=" my-3 h-0.5 w-[50px] border-t-0 bg-neutral-100 dark:bg-white/10"></hr>
          </div>
        </BlurFade>
      </section>

      <section id="timeline">
        <BlurFade delay={BLUR_FADE_DELAY * 8}>
          <p className="text-muted-foreground pb-2">Bio</p>
          <Timeline events={DATA.timeline} />
        </BlurFade>
      </section>

      <section id="separator">
        <BlurFade delay={BLUR_FADE_DELAY * 9}>
          <div className="flex justify-center">
            <hr className=" my-3 h-0.5 w-[50px] border-t-0 bg-neutral-100 dark:bg-white/10"></hr>
          </div>
        </BlurFade>
      </section>

      <section id="find-me-on">
        <BlurFade delay={BLUR_FADE_DELAY * 9}>
          <p className="text-muted-foreground pb-2">Find me on</p>
          <p className="flex gap-2 flex-wrap">
            <Link
              href="https://twitter.com/bettercallgopal"
              className="flex items-center space-x-1 prose-like-link"
            >
              <RiTwitterXLine />
              <span>Twitter</span>
            </Link>
            <Link
              href="https://www.facebook.com/profile.php?id=100067485754453"
              className="flex items-center space-x-1 prose-like-link"
            >
              <FaFacebook />
              <span>Facebook</span>
            </Link>
            <Link
              href="https://www.instagram.com/bettercallgopal"
              className="flex items-center space-x-1 prose-like-link"
            >
              <FaInstagram />
              <span>Instagram</span>
            </Link>
            <Link
              href="https://www.reddit.com/user/Gopal__Verma/"
              className="flex items-center space-x-1 prose-like-link"
            >
              <FaReddit />
              <span>Reddit</span>
            </Link>
            <Link
              href="https://www.linkedin.com/in/vermagopal"
              className="flex items-center space-x-1 prose-like-link"
            >
              <FaLinkedin />
              <span>LinkedIn</span>
            </Link>
            <Link
              href="https://www.quora.com/profile/Gopal-Verma-301"
              className="flex items-center space-x-1 prose-like-link"
            >
              <FaQuora />
              <span>Quora</span>
            </Link>
            <Link
              href="https://www.youtube.com/channel/UCgfABFAZox1a26_iyyUuYeg"
              className="flex items-center space-x-1 prose-like-link"
            >
              <FaYoutube />
              <span>YouTube</span>
            </Link>
            <Link
              href="https://in.pinterest.com/GopalVerma1303/_saved/"
              className="flex items-center space-x-1 prose-like-link"
            >
              <FaPinterest />
              <span>Pinterest</span>
            </Link>
            <Link
              href="https://discord.com/users/777003660244418570"
              className="flex items-center space-x-1 prose-like-link"
            >
              <FaDiscord />
              <span>Discord</span>
            </Link>
          </p>
          <p className="pt-2">
            <span className="text-muted-foreground ">Or mail me at </span>{" "}
            <Link className="prose-like-link" href="mailto:hi@gopx.dev">
              hi@gopx.dev
            </Link>
          </p>
        </BlurFade>
      </section>
      <section id="separator">
        <BlurFade delay={BLUR_FADE_DELAY * 10}>
          <div className="flex justify-center">
            <hr className=" my-3 h-0.5 w-[50px] border-t-0 bg-neutral-100 dark:bg-white/10"></hr>
          </div>
        </BlurFade>
      </section>
      <section id="thankyou">
        <BlurFade delay={BLUR_FADE_DELAY * 10}>
          <Markdown className="prose max-w-full text-pretty font-sans text-muted-foreground dark:prose-invert">
            {DATA["thankyou"]}
          </Markdown>
        </BlurFade>
      </section>
    </main>
  );
}
