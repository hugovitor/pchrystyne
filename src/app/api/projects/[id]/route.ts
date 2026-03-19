import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/api-auth";
import { projectSchema } from "@/lib/validators";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Nao autorizado" }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json();
  const parsed = projectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  await prisma.projectImage.deleteMany({ where: { projectId: id } });

  const updated = await prisma.project.update({
    where: { id },
    data: {
      title: parsed.data.title,
      description: parsed.data.description,
      location: parsed.data.location,
      type: parsed.data.type,
      category: parsed.data.category,
      featured: parsed.data.featured,
      coverImage: parsed.data.coverImage,
      images: {
        create: parsed.data.imageUrls.map((url, index) => ({ url, sortOrder: index })),
      },
    },
    include: { images: true },
  });

  return NextResponse.json(updated);
}

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Nao autorizado" }, { status: 401 });
  }

  const { id } = await params;
  await prisma.project.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
