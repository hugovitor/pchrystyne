import { ProjectsManager } from "@/components/admin/projects-manager";

export default function AdminProjetosPage() {
  return (
    <div className="space-y-4">
      <h2 className="font-serif text-3xl text-neutral-900">Projetos</h2>
      <ProjectsManager />
    </div>
  );
}
