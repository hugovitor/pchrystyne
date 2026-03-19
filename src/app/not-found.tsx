import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-3xl flex-col items-center justify-center space-y-5 px-4 text-center">
      <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">404</p>
      <h1 className="font-serif text-4xl text-neutral-900">Pagina nao encontrada</h1>
      <p className="text-neutral-600">O conteudo solicitado nao esta disponivel no momento.</p>
      <Link href="/" className="rounded-full bg-neutral-900 px-6 py-3 text-sm text-neutral-100">
        Voltar para a Home
      </Link>
    </div>
  );
}