import { allDirectories } from "contentlayer/generated";
import { generatePageMetadata } from "@/lib/metadata";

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

  return (
    <section className="mdx">
      <h1 className="font-bold text-3xl tracking-tight mb-8">
        {directory.title}
      </h1>
      {directory.description && (
        <p className="text-muted-foreground mb-8">{directory.description}</p>
      )}

      {directory.links.map((section, idx) => (
        <div
          key={section.category}
          className="slide-enter"
          style={
            {
              "--enter-stage": idx,
            } as React.CSSProperties
          }
        >
          <h2 className="text-2xl font-extrabold mb-8 pb-1 border-b tracking-tight">
            {section.category}
          </h2>
          <div className="grid gap-4 mb-16">
            {section.items.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 border rounded-lg transition-colors hover:bg-muted"
              >
                <h3 className="font-medium text-lg group-hover:text-primary">
                  {link.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {link.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
