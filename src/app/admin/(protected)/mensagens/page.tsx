import { MessagesManager } from "@/components/admin/messages-manager";

export default function AdminMensagensPage() {
  return (
    <div className="space-y-4">
      <h2 className="font-serif text-3xl text-neutral-900">Mensagens</h2>
      <MessagesManager />
    </div>
  );
}
