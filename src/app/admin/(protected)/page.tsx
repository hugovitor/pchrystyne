import { prisma } from "@/lib/prisma";

export default async function AdminDashboardPage() {
  const [projects, services, testimonials, messages, users] = await Promise.all([
    prisma.project.count(),
    prisma.service.count(),
    prisma.testimonial.count(),
    prisma.contactMessage.count(),
    prisma.user.count(),
  ]);

  const cards = [
    { label: "Projetos", value: projects },
    { label: "Servicos", value: services },
    { label: "Depoimentos", value: testimonials },
    { label: "Mensagens", value: messages },
    { label: "Usuarios", value: users },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h2 className="font-serif text-3xl text-neutral-900">Dashboard</h2>
        <p className="text-neutral-600">Visao geral da plataforma.</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <article key={card.label} className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
            <p className="text-sm text-neutral-500">{card.label}</p>
            <p className="mt-2 text-3xl text-neutral-900">{card.value}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
