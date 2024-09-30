//@ts-nocheck

import { Metadata } from "next";
import BlurFade from "@/components/magicui/blur-fade";
import Link from "next/link";
import Image from "next/image";
import { allProjects } from "contentlayer/generated";
import React from "react";
import GhostLabel from "@/components/GhostLabel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { generatePageMetadata } from "@/lib/metadata";
import { MdxWrapper } from "@/components/mdx-wrapper";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata(
    "Projects",
    "Projects that I created or contributed",
    "projects",
  );
}

function ProjectRow({ project }) {
  return (
    <Link
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center space-x-[18px] w-full opacity-70 hover:opacity-100 transition-opacity duration-300 relative"
    >
      <Avatar className="size-14 rounded-md ">
        <AvatarImage
          alt={"Gopal Verma"}
          src={`/icons/${project.icon}.png`}
          // className="filter grayscale group-hover:grayscale-0 transition-all duration-300"
          className="filter grayscale"
        />
      </Avatar>

      <div className="flex w-full flex-col">
        <p className="leading-[0.9]">
          <span className="text-lg font-bold">{project.name}</span> &mdash;{" "}
          <span className="text-sm">{project.desc} </span>
        </p>
        <p className="opacity-50 text-xs my-[5px]">
          {" "}
          {project.tech?.sort().join(" · ") || ""}
        </p>
      </div>
    </Link>
  );
}

async function getPostFromParams(slug: string) {
  const post = allProjects.find((post) => post._id === "projects.mdx");
  return post || null;
}

export default async function ProjectsPage({ params }: PostPageProps) {
  const post = await getPostFromParams(params.slug);
  const BLUR_FADE_DELAY = 0.09;
  return (
    <section className="mx-auto h-full min-h-screen">
      <div className="space-y-2 mb-8 flex flex-col justify-center items-center">
        <h1 className="text-4xl font-extrabold tracking-tight">{post.title}</h1>
        {post.description && (
          <p className="text-xl text-center text-muted-foreground">
            {post.description}
          </p>
        )}
      </div>
      <section id="separator">
        <div className="flex justify-center">
          <hr className=" my-3 h-0.5 w-[100px] border-t-0 bg-border "></hr>
        </div>
      </section>
      {post.projects.map((category, categoryIndex) => (
        <BlurFade key={category.name} delay={categoryIndex * BLUR_FADE_DELAY}>
          <div className="relative my-40">
            <p className="overflow-hidden overscroll-none text-[100px] leading-[0.95] font-semibold font-anton opacity-[6%] absolute -inset-y-[130px] -inset-x-[24px]">
              {category.category}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
              {category.items.map((project, projectIndex) => (
                <BlurFade
                  key={project.name}
                  delay={
                    categoryIndex * BLUR_FADE_DELAY + (projectIndex + 1) * 0.05
                  }
                >
                  <div className="flex justify-center items-center flex-col">
                    <ProjectRow project={project} />
                  </div>
                </BlurFade>
              ))}
            </div>
          </div>
        </BlurFade>
      ))}
    </section>
  );
}
