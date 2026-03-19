import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { LogoutButton } from "@/components/admin/logout-button";

export default async function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 md:px-6">
      <div className="mb-6 flex items-center justify-between rounded-2xl border border-neutral-200 bg-white px-5 py-4">
        <div>
          <p className="text-sm text-neutral-500">Painel administrativo</p>
          <h1 className="text-lg text-neutral-900">{session.user.name}</h1>
        </div>
        <LogoutButton />
      </div>
      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <AdminSidebar />
        <section className="space-y-6 rounded-2xl border border-neutral-200 bg-white p-5">{children}</section>
      </div>
    </div>
  );
}
