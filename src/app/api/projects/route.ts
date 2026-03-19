import slugify from "slugify";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/api-auth";
import { projectSchema } from "@/lib/validators";

export async function GET() {
  const projects = await prisma.project.findMany({
    include: { images: { orderBy: { sortOrder: "asc" } } },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(projects);
}

export async function POST(req: Request) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Nao autorizado" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = projectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const slugBase = slugify(parsed.data.title, { lower: true, strict: true });
  const slug = `${slugBase}-${Date.now().toString().slice(-4)}`;

  const project = await prisma.project.create({
    data: {
      ...parsed.data,
      slug,
      images: {
        create: parsed.data.imageUrls.map((url, index) => ({ url, sortOrder: index })),
      },
    },
    include: { images: true },
  });

  return NextResponse.json(project, { status: 201 });
}
