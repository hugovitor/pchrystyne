import { buildMetadata } from "@/lib/metadata";
import { getProjects } from "@/lib/services";
import { ProjectsFilter } from "@/components/projects-filter";

export const metadata = buildMetadata("Projetos", "Portfolio de arquitetura residencial, comercial e interiores.");

export default async function ProjetosPage() {
  const projects = await getProjects();

  return (
    <div className="mx-auto w-full max-w-6xl space-y-10 px-4 py-14 md:px-6 md:py-20">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">Portfolio</p>
        <h1 className="font-serif text-4xl text-neutral-900 md:text-5xl">Projetos assinados</h1>
        <p className="max-w-2xl text-neutral-700">
          Selecao de trabalhos com foco em conforto, autenticidade e valor arquitetonico.
        </p>
      </header>

      <ProjectsFilter
        projects={projects.map((project) => ({
          id: project.id,
          title: project.title,
          slug: project.slug,
          category: project.category,
          location: project.location,
          coverImage: project.coverImage,
          type: project.type,
        }))}
      />
    </div>
  );
}
