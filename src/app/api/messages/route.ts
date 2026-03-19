import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactSchema } from "@/lib/validators";
import { requireAdmin } from "@/lib/api-auth";
import { sendContactMessageEmail } from "@/lib/mailer";

export async function GET() {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Nao autorizado" }, { status: 401 });
  }

  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(messages);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const message = await prisma.contactMessage.create({ data: parsed.data });
    await sendContactMessageEmail(parsed.data);

    return NextResponse.json(message, { status: 201 });
  } catch (error) {
    console.error("Failed to process contact message", error);
    return NextResponse.json({ error: "Nao foi possivel enviar sua mensagem." }, { status: 500 });
  }
}
