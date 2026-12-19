//@ts-nocheck

import {
  defineDocumentType,
  defineNestedType,
  makeSource,
} from "contentlayer/source-files";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { visit } from "unist-util-visit";
import { codeImport } from "remark-code-import";
import rehypeKatex from "rehype-katex";
import remarkMath from "remark-math";
import { describe } from "node:test";

/** @type {import('contentlayer/source-files').ComputedFields} */
const computedFields = {
  slug: {
    type: "string",
    resolve: (doc) => `/${doc._raw.flattenedPath}`,
  },
  slugAsParams: {
    type: "string",
    resolve: (doc) => doc._raw.flattenedPath.split("/").slice(1).join("/"),
  },
};

export const Home = defineDocumentType(() => ({
  name: "Home",
  filePathPattern: `home.mdx`,
  contentType: "mdx",
  fields: {
    title: {
      type: "string",
      required: true,
    },
    description: {
      type: "string",
    },
  },
  computedFields,
}));

export const Chat = defineDocumentType(() => ({
  name: "Chat",
  filePathPattern: `chat.mdx`,
  contentType: "mdx",
  fields: {
    title: {
      type: "string",
      required: true,
    },
    description: {
      type: "string",
    },
  },
  computedFields,
}));

const GearItem = defineNestedType(() => ({
  name: "GearItem",
  fields: {
    name: { type: "string", required: true },
    category: { type: "string", required: true },
    imgUrl: { type: "string", required: true },
    link: { type: "string", required: true },
  },
}));

export const Gear = defineDocumentType(() => ({
  name: "Gear",
  filePathPattern: `gears.mdx`,
  contentType: "mdx",
  fields: {
    title: {
      type: "string",
      required: true,
    },
    description: {
      type: "string",
    },
    items: {
      type: "list",
      of: GearItem,
      required: true,
    },
  },
  computedFields,
}));

const ArtItem = defineNestedType(() => ({
  name: "ArtItem",
  fields: {
    name: { type: "string", required: true },
    desc: { type: "string", required: true },
    imgUrl: { type: "string", required: true },
    date: { type: "date", required: true },
    loc: { type: "string", required: true },
    shotOn: { type: "string", required: true },
  },
}));

export const Art = defineDocumentType(() => ({
  name: "Art",
  filePathPattern: `arts.mdx`,
  contentType: "mdx",
  fields: {
    title: {
      type: "string",
      required: true,
    },
    description: {
      type: "string",
    },
    items: {
      type: "list",
      of: ArtItem,
      required: true,
    },
  },
  computedFields,
}));

const ProjectItem = defineNestedType(() => ({
  name: "ProjectItem",
  fields: {
    name: { type: "string", required: true },
    link: { type: "string", required: true },
    desc: { type: "string", required: true },
    icon: { type: "string", required: true },
    tech: {
      type: "list",
      of: { type: "string" },
      required: true,
    },
  },
}));

const ProjectCategory = defineNestedType(() => ({
  name: "ProjectCategory",
  fields: {
    category: { type: "string", required: true },
    items: {
      type: "list",
      of: ProjectItem,
      required: true,
    },
  },
}));

export const Project = defineDocumentType(() => ({
  name: "Project",
  filePathPattern: `projects.mdx`,
  contentType: "mdx",
  fields: {
    title: {
      type: "string",
      required: true,
    },
    description: {
      type: "string",
      required: true,
    },
    projects: {
      type: "list",
      of: ProjectCategory,
      required: true,
    },
  },
}));

export const Blog = defineDocumentType(() => ({
  name: "Blog",
  filePathPattern: `blogs/**/*.mdx`,
  contentType: "mdx",
  fields: {
    title: {
      type: "string",
      required: true,
    },
    publishedAt: {
      type: "date",
      required: true,
    },
    summary: {
      type: "string",
      required: true,
    },
    duration: {
      type: "string",
      required: true,
    },
  },
  computedFields,
}));

export const Research = defineDocumentType(() => ({
  name: "Research",
  filePathPattern: `research/**/*.mdx`,
  contentType: "mdx",
  fields: {
    title: {
      type: "string",
      required: true,
    },
    publishedAt: {
      type: "date",
      required: true,
    },
    summary: {
      type: "string",
      required: true,
    },
    duration: {
      type: "string",
      required: true,
    },
  },
  computedFields,
}));

export const Note = defineDocumentType(() => ({
  name: "Note",
  filePathPattern: `notes/**/*.mdx`,
  contentType: "mdx",
  fields: {
    title: {
      type: "string",
      required: true,
    },
    publishedAt: {
      type: "date",
      required: true,
    },
    summary: {
      type: "string",
      required: true,
    },
    subject: {
      type: "string",
      required: true,
    },
    duration: {
      type: "string",
      required: true,
    },
  },
  computedFields,
}));

const DirectoryItem = defineNestedType(() => ({
  name: "DirectoryItem",
  fields: {
    title: { type: "string", required: true },
    url: { type: "string", required: true },
    description: { type: "string", required: true },
  },
}));

const DirectoryCategory = defineNestedType(() => ({
  name: "DirectoryCategory",
  fields: {
    category: { type: "string", required: true },
    items: {
      type: "list",
      of: DirectoryItem,
      required: true,
    },
  },
}));

export const Directory = defineDocumentType(() => ({
  name: "Directory",
  filePathPattern: `directory.mdx`,
  contentType: "mdx",
  fields: {
    title: {
      type: "string",
      required: true,
    },
    description: {
      type: "string",
    },
    links: {
      type: "list",
      of: DirectoryCategory,
      required: true,
    },
  },
  computedFields,
}));

// remark-math@6 keeps parser state on `this.data`, but the mdast-util-from-markdown@1
// bundled with Contentlayer's MDX only has getData/setData. Bridge the two, otherwise
// any `$$` block crashes the build.
function remarkMathCompat() {
  remarkMath.call(this);
  const extension = this.data().fromMarkdownExtensions.at(-1);

  for (const handlers of [extension.enter, extension.exit]) {
    for (const [name, handler] of Object.entries(handlers)) {
      handlers[name] = function (token) {
        const context = this;
        context.data ??= {
          get mathFlowInside() {
            return context.getData("mathFlowInside");
          },
          set mathFlowInside(value) {
            context.setData("mathFlowInside", value);
          },
        };
        return handler.call(context, token);
      };
    }
  }
}

export default makeSource({
  disableImportAliasWarning: true,
  contentDirPath: "./content",
  contentDirExclude: ["research/**/*.ipynb", "notes/**/*.ipynb"],
  documentTypes: [Home, Blog, Research, Note, Chat, Gear, Art, Project, Directory],
  mdx: {
    remarkPlugins: [remarkGfm, codeImport, remarkMathCompat],
    rehypePlugins: [
      rehypeKatex,
      rehypeSlug,
      [
        rehypePrettyCode,
        {
          theme: {
            dark: "vitesse-dark",
            light: "vitesse-light",
          },
          onVisitLine(node) {
            // Prevent lines from collapsing in `display: grid` mode, and allow empty
            // lines to be copy/pasted
            if (node.children.length === 0) {
              node.children = [{ type: "text", value: " " }];
            }
          },
          onVisitHighlightedLine(node) {
            node.properties.className.push("line--highlighted");
          },
          onVisitHighlightedWord(node) {
            node.properties.className = ["word--highlighted"];
          },
        },
      ],
      [
        rehypeAutolinkHeadings,
        {
          properties: {
            className: ["subheading-anchor"],
            ariaLabel: "Link to section",
          },
        },
      ],
    ],
  },
});
