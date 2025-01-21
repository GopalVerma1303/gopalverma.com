import { allDirectories } from "contentlayer/generated";
import { generatePageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { SectionAnchorHeading } from "@/components/section-anchor-heading";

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

  // Sort categories alphabetically and group by first letter
  const sortedLinks = [...directory.links]
    .sort((a, b) => a.category.localeCompare(b.category))
    .map((section) => ({
      ...section,
      firstLetter: section.category.charAt(0).toUpperCase(),
      items: [...section.items].sort((a, b) => a.title.localeCompare(b.title)),
    }));

  // Group sections by first letter
  const groupedSections = sortedLinks.reduce(
    (acc, section) => {
      const letter = section.firstLetter;
      if (!acc[letter]) {
        acc[letter] = [];
      }
      acc[letter].push(section);
      return acc;
    },
    {} as Record<string, typeof sortedLinks>,
  );

  return (
    <div className="relative">
      <section className="mdx">
        {Object.entries(groupedSections).map(
          ([letter, sections], letterIdx) => (
            <div key={letter}>
              {sections.map((section, sectionIdx) => (
                <div
                  key={section.category}
                  className="slide-enter mb-16"
                  style={
                    {
                      "--enter-stage": letterIdx + sectionIdx,
                    } as React.CSSProperties
                  }
                >
                  <SectionAnchorHeading className="border-none w-fit">
                    {section.category}
                  </SectionAnchorHeading>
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
                          <tr
                            key={link.url}
                            className="border-b last:border-none"
                          >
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
            </div>
          ),
        )}
      </section>
    </div>
  );
}
