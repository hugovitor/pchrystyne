import Link from "next/link";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/projetos", label: "Projetos" },
  { href: "/admin/servicos", label: "Servicos" },
  { href: "/admin/depoimentos", label: "Depoimentos" },
  { href: "/admin/mensagens", label: "Mensagens" },
  { href: "/admin/usuarios", label: "Usuarios" },
];

export function AdminSidebar() {
  return (
    <aside className="w-full rounded-2xl border border-neutral-200 bg-white p-4 lg:w-64">
      <p className="mb-4 text-xs uppercase tracking-[0.25em] text-neutral-500">Admin</p>
      <nav className="space-y-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="block rounded-xl px-3 py-2 text-sm text-neutral-700 transition hover:bg-neutral-100 hover:text-neutral-900"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
