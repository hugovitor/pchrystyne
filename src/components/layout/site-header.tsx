"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/sobre", label: "Sobre" },
  { href: "/projetos", label: "Projetos" },
  { href: "/servicos", label: "Servicos" },
  { href: "/contato", label: "Contato" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-900/8 bg-(--background)/96 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        <Link href="/" className="flex flex-col leading-none gap-0.5">
          <span className="text-[9px] uppercase tracking-[0.45em] text-neutral-400">Arquitetura</span>
          <span className="text-sm tracking-[0.22em] text-neutral-900 font-medium">PALLOMA CHRYSTYNE</span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-neutral-600 md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={[
                  "relative py-0.5 tracking-wide transition-colors duration-200 hover:text-neutral-900",
                  "bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-position-[0_100%] transition-[background-size,color] duration-300",
                  active
                    ? "text-neutral-900 bg-size-[100%_1px]"
                    : "bg-size-[0%_1px] hover:bg-size-[100%_1px]",
                ].join(" ")}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <a
          href={siteConfig.whatsapp}
          target="_blank"
          rel="noreferrer"
          className="text-sm tracking-wide text-neutral-900 border-b border-neutral-700 pb-px transition-colors duration-200 hover:text-(--gold) hover:border-(--gold)"
        >
          WhatsApp ↗
        </a>
      </div>
    </header>
  );
}

