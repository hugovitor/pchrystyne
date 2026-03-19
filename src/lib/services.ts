import { prisma } from "@/lib/prisma";
import { mockProjects, mockServices, mockTestimonials } from "@/lib/mock-data";

export async function getProjects() {
  try {
    const data = await prisma.project.findMany({
      include: { images: { orderBy: { sortOrder: "asc" } } },
      orderBy: { createdAt: "desc" },
    });
    return data;
  } catch {
    return mockProjects;
  }
}

export async function getFeaturedProjects() {
  const projects = await getProjects();
  return projects.filter((project) => project.featured).slice(0, 3);
}

export async function getProjectBySlug(slug: string) {
  try {
    return await prisma.project.findUnique({
      where: { slug },
      include: { images: { orderBy: { sortOrder: "asc" } } },
    });
  } catch {
    return mockProjects.find((project) => project.slug === slug) ?? null;
  }
}

export async function getServices() {
  try {
    return await prisma.service.findMany({ orderBy: { createdAt: "desc" } });
  } catch {
    return mockServices;
  }
}

export async function getTestimonials() {
  try {
    return await prisma.testimonial.findMany({
      where: { featured: true },
      orderBy: { createdAt: "desc" },
      take: 6,
    });
  } catch {
    return mockTestimonials;
  }
}
