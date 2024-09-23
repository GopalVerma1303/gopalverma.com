//@ts-nocheck

import { Metadata } from "next";
import BlurFade from "@/components/magicui/blur-fade";
import Link from "next/link";
import Image from "next/image";
import { allProjects } from "contentlayer/generated";
import React from "react";
import GhostLabel from "@/components/GhostLabel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export async function generateMetadata({ params }): Promise<Metadata> {
  const post = await getPostFromParams(params.slug);

  if (!post) {
    return {
      title: "Projects",
      description: "Projects that I created or contributed",
    };
  }

  return {
    title: post.title,
    description: post.description,
  };
}

const BLUR_FADE_DELAY = 0.04;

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

  return (
    <section className="mx-auto h-full min-h-screen">
      <div className="space-y-2 mb-8 flex flex-col justify-center items-center">
        <h1 className="text-4xl font-bold tracking-tighter">{post.title}</h1>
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
        <div key={category.name} className="relative my-40">
          <BlurFade delay={BLUR_FADE_DELAY}>
            <p className="overflow-hidden overscroll-none text-[100px] leading-[0.95] font-semibold font-anton opacity-[5%] absolute -inset-y-[130px] -inset-x-[24px]">
              {category.category}
            </p>
          </BlurFade>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
            {category.items.map((project, projectIndex) => (
              <BlurFade
                delay={
                  BLUR_FADE_DELAY * 2 +
                  (categoryIndex * category.items.length + projectIndex) * 0.05
                }
                key={project.name}
                className="flex justify-center items-center flex-col"
              >
                <ProjectRow project={project} />
              </BlurFade>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
