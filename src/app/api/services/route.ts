import slugify from "slugify";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/api-auth";
import { serviceSchema } from "@/lib/validators";

export async function GET() {
  const services = await prisma.service.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(services);
}

export async function POST(req: Request) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Nao autorizado" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = serviceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const slugBase = slugify(parsed.data.title, { lower: true, strict: true });
  const slug = `${slugBase}-${Date.now().toString().slice(-4)}`;

  const service = await prisma.service.create({ data: { ...parsed.data, slug } });
  return NextResponse.json(service, { status: 201 });
}
