//@ts-nocheck

import BlurFade from "@/components/magicui/blur-fade";
import Link from "next/link";
import Image from "next/image";
import { allProjects } from "contentlayer/generated";
import React from "react";
import GhostLabel from "@/components/GhostLabel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export const metadata = {
  title: "Projects",
  description: "A showcase of my projects and contributions.",
};

const BLUR_FADE_DELAY = 0.04;

function ProjectRow({ project }) {
  return (
    <Link
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center space-x-[12px] w-full opacity-70 hover:opacity-100 transition-opacity duration-300 ease-in-out my-[20px] relative"
    >
      <Avatar className="size-10 rounded-md ">
        <AvatarImage alt={"Gopal Verma"} src={`/icons/${project.icon}.png`} />
      </Avatar>

      <div className="flex w-full flex-col md:items-center md:flex-row md:gap-[12px]">
        <div className="flex gap-[5px] items-center">
          <p className="text-lg">{project.name}</p>
        </div>
        <div className="flex items-center flex-shrink-0">
          <p className="opacity-50 text-sm">{project.desc}</p>
        </div>
        <p className="opacity-50 text-sm">&middot;</p>
        <p className="opacity-50 text-sm">
          {" "}
          {project.tech?.sort().join(", ") || ""}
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
    <section className="mx-auto">
      <div className="space-y-2 mb-8 flex flex-col justify-center items-center">
        <h1 className="text-4xl font-bold tracking-tighter">{post.title}</h1>
        {post.description && (
          <p className="text-xl text-muted-foreground">{post.description}</p>
        )}
      </div>
      <section id="separator">
        <div className="flex justify-center">
          <hr className=" my-3 h-0.5 w-[100px] border-t-0 bg-border "></hr>
        </div>
      </section>
      {post.projects.map((category, categoryIndex) => (
        <div key={category.name} className="relative mt-32">
          {/* <GhostLabel */}
          {/*   blurFadeDuration={BLUR_FADE_DELAY} */}
          {/*   text={category.category} */}
          {/* /> */}
          {category.items.map((project, projectIndex) => (
            <BlurFade
              delay={
                BLUR_FADE_DELAY * 2 +
                (categoryIndex * category.items.length + projectIndex) * 0.05
              }
              key={project.name}
            >
              <ProjectRow project={project} />
            </BlurFade>
          ))}
        </div>
      ))}
    </section>
  );
}
