import { getPage } from "@/lib/contentlayer-utils";
import { notFound } from "next/navigation";
import { useMDXComponent } from "next-contentlayer/hooks";

export default function Page({ params }: { params: { slug: string } }) {
  const page = getPage(params.slug);

  if (!page) {
    notFound();
  }

  const MDXContent = useMDXComponent(page.body.code);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">{page.title}</h1>
      <MDXContent />
      <h1>Gopal</h1>
    </div>
  );
}
