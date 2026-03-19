import { hash } from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = "admin@palloma.com";
  const adminPassword = await hash("admin123", 10);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { password: adminPassword, role: "ADMIN", name: "Administrador" },
    create: {
      email: adminEmail,
      password: adminPassword,
      role: "ADMIN",
      name: "Administrador",
    },
  });

  const service = await prisma.service.upsert({
    where: { slug: "projeto-arquitetonico-completo-seed" },
    update: {},
    create: {
      title: "Projeto Arquitetonico Completo",
      slug: "projeto-arquitetonico-completo-seed",
      description: "Estudo, anteprojeto e detalhamento tecnico para obras residenciais e comerciais.",
    },
  });

  const project = await prisma.project.upsert({
    where: { slug: "casa-horizonte-seed" },
    update: {},
    create: {
      title: "Casa Horizonte",
      slug: "casa-horizonte-seed",
      description: "Residencia com composicao minimalista e materiais naturais.",
      location: "Recife - PE",
      type: "Residencial",
      category: "Arquitetura",
      featured: true,
      coverImage: "/portfolio-1.svg",
    },
  });

  await prisma.projectImage.createMany({
    data: [
      { projectId: project.id, url: "/portfolio-1.svg", sortOrder: 0 },
      { projectId: project.id, url: "/portfolio-2.svg", sortOrder: 1 },
    ],
    skipDuplicates: true,
  });

  await prisma.testimonial.create({
    data: {
      name: "Cliente Seed",
      role: "Residencial",
      content: "Projeto impecavel e atendimento de alto nivel.",
      rating: 5,
      featured: true,
    },
  });

  console.log("Seed finalizada", { service: service.title, project: project.title });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
