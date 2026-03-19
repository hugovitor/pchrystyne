import Image from "next/image";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Sobre", "Conheca a historia, valores e visao da Palloma Chrystyne Arquitetura.");

export default function SobrePage() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-16 px-4 py-14 md:px-6 md:py-20">
      <section className="grid gap-12 md:grid-cols-2 md:items-center">
        <div className="space-y-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.38em] text-(--gold) mb-3">Sobre o escritorio</p>
            <div className="h-px w-10 bg-(--gold) mb-6" />
          </div>
          <h1 className="font-serif text-4xl text-neutral-900 md:text-5xl">Palloma Chrystyne</h1>
          <p className="text-neutral-600 leading-relaxed">
            Com atuacao em projetos residenciais e comerciais de alto padrao, o escritorio combina repertorio tecnico, sensibilidade estetica e estrategia espacial para criar ambientes que refletem identidade e sofisticacao.
          </p>
        </div>
        <div className="overflow-hidden rounded-2xl bg-neutral-100">
          <Image src="/portfolio-1.svg" alt="Retrato profissional" width={900} height={600} className="h-full w-full object-cover" />
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {[
          {
            title: "Missao",
            text: "Desenvolver projetos com excelencia tecnica e sensibilidade humana, elevando a qualidade de vida por meio da arquitetura.",
          },
          {
            title: "Visao",
            text: "Ser referencia em arquitetura contemporanea de alto padrao no Nordeste brasileiro.",
          },
          {
            title: "Valores",
            text: "Transparencia, curadoria estetica, funcionalidade e compromisso com resultados perenes.",
          },
        ].map((item) => (
          <article key={item.title} className="border-t border-(--gold) pt-6 space-y-3">
            <h2 className="font-serif text-2xl text-neutral-900">{item.title}</h2>
            <p className="text-sm text-neutral-600 leading-relaxed">{item.text}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

