import { buildMetadata } from "@/lib/metadata";
import { getServices } from "@/lib/services";

export const metadata = buildMetadata("Servicos", "Conheca os servicos premium oferecidos pelo escritorio.");

export default async function ServicosPage() {
  const services = await getServices();

  return (
    <div className="mx-auto w-full max-w-6xl space-y-10 px-4 py-14 md:px-6 md:py-20">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">Servicos</p>
        <h1 className="font-serif text-4xl text-neutral-900 md:text-5xl">Solucoes completas em arquitetura</h1>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {services.map((service) => (
          <article key={service.id} className="rounded-2xl border border-neutral-200 bg-white p-6">
            <h2 className="font-serif text-2xl text-neutral-900">{service.title}</h2>
            <p className="mt-3 text-neutral-700">{service.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
