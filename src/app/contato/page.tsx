import { ContactForm } from "@/components/contact-form";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata("Contato", "Fale com a Palloma Chrystyne Arquitetura e solicite atendimento.");

export default function ContatoPage() {
  return (
    <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 md:grid-cols-2 md:px-6 md:py-20">
      <div className="space-y-6">
        <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">Contato</p>
        <h1 className="font-serif text-4xl text-neutral-900 md:text-5xl">Vamos conversar sobre seu projeto?</h1>
        <p className="text-neutral-700">Preencha o formulario ou fale direto no WhatsApp para um atendimento inicial.</p>
        <a
          href={siteConfig.whatsapp}
          target="_blank"
          rel="noreferrer"
          className="inline-flex rounded-full bg-neutral-900 px-6 py-3 text-sm text-neutral-100"
        >
          Chamar no WhatsApp
        </a>

        <div className="overflow-hidden rounded-2xl border border-neutral-200">
          <iframe title="Mapa" src={siteConfig.googleMapsEmbed} className="h-64 w-full" loading="lazy" />
        </div>
      </div>
      <ContactForm />
    </div>
  );
}
