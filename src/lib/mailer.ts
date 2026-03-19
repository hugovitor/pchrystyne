import nodemailer from "nodemailer";

type ContactMessagePayload = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getRequiredEnv(name: string) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function createTransporter() {
  const host = getRequiredEnv("SMTP_HOST");
  const port = Number(getRequiredEnv("SMTP_PORT"));
  const user = getRequiredEnv("SMTP_USER");
  const pass = getRequiredEnv("SMTP_PASS");
  const secure = process.env.SMTP_SECURE === "true" || port === 465;

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });
}

export async function sendContactMessageEmail(payload: ContactMessagePayload) {
  const to = process.env.CONTACT_RECEIVER_EMAIL ?? "palloma.csd@gmail.com";
  const from = process.env.CONTACT_SENDER_EMAIL ?? process.env.SMTP_USER ?? "no-reply@pallomac.local";
  const transporter = createTransporter();

  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safePhone = escapeHtml(payload.phone);
  const safeMessage = escapeHtml(payload.message).replaceAll("\n", "<br />");

  await transporter.sendMail({
    from,
    to,
    replyTo: payload.email,
    subject: "Novo contato pelo site",
    text: [
      "Novo contato recebido:",
      `Nome: ${payload.name}`,
      `Email: ${payload.email}`,
      `Telefone: ${payload.phone}`,
      "",
      "Mensagem:",
      payload.message,
    ].join("\n"),
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #222;">
        <h2 style="margin: 0 0 12px;">Novo contato recebido</h2>
        <p><strong>Nome:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Telefone:</strong> ${safePhone}</p>
        <p><strong>Mensagem:</strong><br />${safeMessage}</p>
      </div>
    `,
  });
}
