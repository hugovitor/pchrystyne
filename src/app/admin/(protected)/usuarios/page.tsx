import { UsersManager } from "@/components/admin/users-manager";

export default function AdminUsuariosPage() {
  return (
    <div className="space-y-4">
      <h2 className="font-serif text-3xl text-neutral-900">Usuarios</h2>
      <UsersManager />
    </div>
  );
}
