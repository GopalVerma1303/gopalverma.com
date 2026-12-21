//@ts-nocheck
import { Metadata } from "next";
import Link from "next/link";
import Image from "@/components/SmartImage";
import { allProjects } from "contentlayer/generated";
import React from "react";
import { generatePageMetadata } from "@/lib/metadata";
import GhostLabel from "@/components/GhostLabel";
export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata(
    "Projects",
    "Projects that I created or contributed",
    "projects"
  );
}

function ProjectRow({ project, index }) {
  return (
    <Link
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        "--enter-stage": index,
        "--enter-step": "60ms",
      }}
      className="group flex items-center space-x-[18px] w-full opacity-70 hover:opacity-100 transition-opacity duration-300 relative"
    >
      <div className="relative flex size-14 shrink-0 overflow-hidden rounded-md">
        <Image
          alt={project.name}
          src={`/icons/${project.icon}${project.icon.includes(".") ? "" : ".png"}`}
          width={56}
          height={56}
          className="aspect-square h-full w-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-300"
        />
      </div>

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
        <h1 className="text-4xl font-extrabold tracking-tight">{post.title}</h1>
        {post.description && (
          <p className="text-xl text-center text-muted-foreground">
            {post.description}
          </p>
        )}
      </div>
      <section id="separator">
        <div className="flex justify-center">
          <hr className="my-3 h-0.5 w-[100px] border-t-0 bg-border"></hr>
        </div>
      </section>
      <div className="mdx">
        {post.projects.map((category, categoryIndex) => (
          <div
            key={category.name}
            className="relative mt-40 slide-enter"
            style={
              {
                "--enter-stage": categoryIndex - 2,
              } as React.CSSProperties
            }
          >
            <p
              className="mdx overflow-hidden text-[100px] leading-[0.95] font-semibold font-anton opacity-[6%] absolute -inset-y-[130px] -inset-x-[24px] pointer-events-none select-none"
              style={
                {
                  "--enter-stage": categoryIndex - 2,
                } as React.CSSProperties
              }
            >
              {category.category}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
              {category.items.map((project, projectIndex) => (
                <div
                  key={project.name}
                  className="flex justify-center items-center flex-col"
                  style={
                    {
                      "--enter-stage": projectIndex,
                    } as React.CSSProperties
                  }
                >
                  <ProjectRow project={project} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
