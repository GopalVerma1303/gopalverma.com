//@ts-nocheck

import { defineDocumentType, makeSource } from "contentlayer/source-files";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { visit } from "unist-util-visit";
import { codeImport } from "remark-code-import";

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

// export const Doc = defineDocumentType(() => ({
//   name: "Doc",
//   filePathPattern: `docs/**/*.mdx`,
//   contentType: "mdx",
//   fields: {
//     title: {
//       type: "string",
//       required: true,
//     },
//     description: {
//       type: "string",
//     },
//     published: {
//       type: "boolean",
//       default: true,
//     },
//   },
//   computedFields,
// }));
//
// export const Guide = defineDocumentType(() => ({
//   name: "Guide",
//   filePathPattern: `guides/**/*.mdx`,
//   contentType: "mdx",
//   fields: {
//     title: {
//       type: "string",
//       required: true,
//     },
//     description: {
//       type: "string",
//     },
//     date: {
//       type: "date",
//       required: true,
//     },
//     published: {
//       type: "boolean",
//       default: true,
//     },
//     featured: {
//       type: "boolean",
//       default: false,
//     },
//   },
//   computedFields,
// }));
//
// export const Post = defineDocumentType(() => ({
//   name: "Post",
//   filePathPattern: `blog/**/*.mdx`,
//   contentType: "mdx",
//   fields: {
//     title: {
//       type: "string",
//       required: true,
//     },
//     description: {
//       type: "string",
//     },
//     date: {
//       type: "date",
//       required: true,
//     },
//     published: {
//       type: "boolean",
//       default: true,
//     },
//     image: {
//       type: "string",
//       required: true,
//     },
//     authors: {
//       // Reference types are not embedded.
//       // Until this is fixed, we can use a simple list.
//       // type: "reference",
//       // of: Author,
//       type: "list",
//       of: { type: "string" },
//       required: true,
//     },
//   },
//   computedFields,
// }));
//
// export const Author = defineDocumentType(() => ({
//   name: "Author",
//   filePathPattern: `authors/**/*.mdx`,
//   contentType: "mdx",
//   fields: {
//     title: {
//       type: "string",
//       required: true,
//     },
//     description: {
//       type: "string",
//     },
//     avatar: {
//       type: "string",
//       required: true,
//     },
//     twitter: {
//       type: "string",
//       required: true,
//     },
//   },
//   computedFields,
// }));
//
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
//
// export const Project = defineDocumentType(() => ({
//   name: "Project",
//   filePathPattern: `projects/**/*.mdx`,
//   contentType: "mdx",
//   fields: {
//     title: {
//       type: "string",
//       required: true,
//     },
//     display: {
//       type: "string",
//       required: true,
//     },
//     description: {
//       type: "string",
//     },
//     wrapperClass: {
//       type: "string",
//     },
//     art: {
//       type: "string",
//     },
//     projects: {
//       type: "json",
//       required: true,
//     },
//   },
//   computedFields,
// }));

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
  },
  computedFields,
}));

export default makeSource({
  contentDirPath: "./content",
  documentTypes: [Blog, Note, Chat],
  mdx: {
    remarkPlugins: [remarkGfm, codeImport],
    rehypePlugins: [
      rehypeSlug,
      () => (tree) => {
        visit(tree, (node) => {
          if (node?.type === "element" && node?.tagName === "pre") {
            const [codeEl] = node.children;
            if (codeEl.tagName !== "code") {
              return;
            }

            if (codeEl.data?.meta) {
              // Extract event from meta and pass it down the tree.
              const regex = /event="([^"]*)"/;
              const match = codeEl.data?.meta.match(regex);
              if (match) {
                node.__event__ = match ? match[1] : null;
                codeEl.data.meta = codeEl.data.meta.replace(regex, "");
              }
            }

            node.__rawString__ = codeEl.children?.[0].value;
            node.__src__ = node.properties?.__src__;
            node.__style__ = node.properties?.__style__;
          }
        });
      },
      [
        rehypePrettyCode,
        {
          theme: "vitesse-dark",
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
