import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getProjectBySlug } from "@/lib/services";
import { siteConfig } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {
      title: `Projeto | ${siteConfig.name}`,
    };
  }

  return {
    title: `${project.title} | ${siteConfig.name}`,
    description: project.description,
  };
}

export default async function ProjetoDetalhePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-10 px-4 py-14 md:px-6 md:py-20">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">{project.type}</p>
        <h1 className="font-serif text-4xl text-neutral-900 md:text-5xl">{project.title}</h1>
        <p className="text-neutral-700">{project.description}</p>
        <p className="text-sm text-neutral-500">{project.location}</p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {[project.coverImage, ...project.images.map((image) => image.url)].map((url, index) => (
          <Image
            key={`${url}-${index}`}
            src={url}
            alt={`${project.title} ${index + 1}`}
            width={1200}
            height={900}
            className="h-72 w-full rounded-2xl border border-neutral-200 object-cover"
          />
        ))}
      </div>
    </div>
  );
}
