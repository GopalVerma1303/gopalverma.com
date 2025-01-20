import { allDirectories } from "contentlayer/generated";
import { generatePageMetadata } from "@/lib/metadata";
import Link from "next/link";

export async function generateMetadata() {
  return generatePageMetadata(
    "Directory",
    "A collection of helpful links",
    "directory",
  );
}

export default function DirectoryPage() {
  const directory = allDirectories[0];

  if (!directory) {
    return <div>No directory content found.</div>;
  }

  // Sort categories alphabetically
  const sortedLinks = [...directory.links]
    .sort((a, b) => a.category.localeCompare(b.category))
    .map((section) => ({
      ...section,
      // Sort items within each category alphabetically
      items: [...section.items].sort((a, b) => a.title.localeCompare(b.title)),
    }));

  return (
    <section className="mdx">
      {sortedLinks.map((section, idx) => (
        <div
          key={section.category}
          className="slide-enter mb-16"
          style={
            {
              "--enter-stage": idx,
            } as React.CSSProperties
          }
        >
          <h2 className="text-2xl font-extrabold mb-8 pb-1 relative z-10 border-b tracking-tight mdx">
            {section.category}
          </h2>
          <div className="my-6 w-full overflow-y-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="px-4 py-2 text-sm text-foreground text-left font-bold">
                    Name
                  </th>
                  <th className="px-4 py-2 text-sm text-foreground text-left font-bold">
                    Description
                  </th>
                </tr>
              </thead>
              <tbody>
                {section.items.map((link) => (
                  <tr key={link.url} className="border-b last:border-none">
                    <td className="px-4 py-2 text-left text-sm">
                      <Link
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="prose-like-link"
                      >
                        {link.title}
                      </Link>
                    </td>
                    <td className="px-4 py-2 text-left text-sm text-muted-foreground">
                      {link.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </section>
  );
}
