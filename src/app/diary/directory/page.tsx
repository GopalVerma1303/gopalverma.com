import { allDirectories } from "contentlayer/generated";
import { generatePageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { AlphabetNav } from "@/components/alphabet-nav";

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

  // Get unique first letters for the alphabet nav
  const activeLetters = new Set(
    sortedLinks.map((section) => section.firstLetter),
  );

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
      {/* <AlphabetNav activeLetters={activeLetters} /> */}
      <section className="mdx pr-10">
        {Object.entries(groupedSections).map(
          ([letter, sections], letterIdx) => (
            <div key={letter} id={`section-${letter}`}>
              {/* <h2 className="text-3xl font-bold tracking-tight mt-8 mb-6 text-primary sticky top-4 bg-background/80 backdrop-blur-sm z-10"> */}
              {/*   {letter} */}
              {/* </h2> */}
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
