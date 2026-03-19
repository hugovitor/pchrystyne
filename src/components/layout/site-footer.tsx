import Link from "next/link";
import { siteConfig } from "@/lib/site";

const navLinks = [
  { href: "/sobre", label: "Sobre" },
  { href: "/projetos", label: "Projetos" },
  { href: "/servicos", label: "Servicos" },
  { href: "/contato", label: "Contato" },
];

export function SiteFooter() {
  return (
    <footer className="bg-neutral-950 text-neutral-400">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
        <div className="grid gap-12 py-16 md:grid-cols-3 md:py-20">
          <div className="space-y-4">
            <p className="text-[9px] uppercase tracking-[0.4em] text-neutral-600">Escritorio</p>
            <p className="text-sm tracking-[0.2em] text-neutral-100">PALLOMA CHRYSTYNE</p>
            <p className="text-sm leading-relaxed text-neutral-500">{siteConfig.description}</p>
          </div>

          <div className="space-y-4">
            <p className="text-[9px] uppercase tracking-[0.4em] text-neutral-600">Contato</p>
            <address className="not-italic space-y-1.5 text-sm text-neutral-500">
              <p>{siteConfig.address}</p>
              <p>contato@palloma.arq.br</p>
            </address>
            <div className="flex gap-5 text-sm">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noreferrer"
                className="transition-colors duration-200 hover:text-neutral-200"
              >
                Instagram ↗
              </a>
              <a
                href={siteConfig.facebook}
                target="_blank"
                rel="noreferrer"
                className="transition-colors duration-200 hover:text-neutral-200"
              >
                Facebook ↗
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-[9px] uppercase tracking-[0.4em] text-neutral-600">Navegacao</p>
            <nav className="flex flex-col gap-2 text-sm">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="w-fit transition-colors duration-200 hover:text-neutral-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="border-t border-neutral-800 py-5 flex items-center justify-between text-xs text-neutral-600">
          <p>&copy; {new Date().getFullYear()} Palloma Chrystyne Arquitetura</p>
          <Link href="/admin/login" className="transition-colors duration-200 hover:text-neutral-400">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}

