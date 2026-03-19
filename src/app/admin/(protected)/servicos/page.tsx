import { ServicesManager } from "@/components/admin/services-manager";

export default function AdminServicosPage() {
  return (
    <div className="space-y-4">
      <h2 className="font-serif text-3xl text-neutral-900">Servicos</h2>
      <ServicesManager />
    </div>
  );
}
