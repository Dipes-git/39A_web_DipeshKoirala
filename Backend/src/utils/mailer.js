import nodemailer from "nodemailer";
let transporterPromise;
async function createTransporter() {
  const mode = process.env.MAIL_MODE || "console";
  if (mode === "smtp") {
    const port = Number(process.env.SMTP_PORT || 587);
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }
  if (mode === "ethereal") {
    const account = await nodemailer.createTestAccount();
    return nodemailer.createTransport({
      host: account.smtp.host,
      port: account.smtp.port,
      secure: account.smtp.secure,
      auth: { user: account.user, pass: account.pass },
    });
  }
  return nodemailer.createTransport({ jsonTransport: true });
}
export async function sendMail({ to, subject, text, html }) {
  transporterPromise ??= createTransporter();
  const transporter = await transporterPromise;
  const info = await transporter.sendMail({
    from: process.env.MAIL_FROM || "CampusHub <no-reply@campushub.test>",
    to,
    subject,
    text,
    html,
  });
  const mode = process.env.MAIL_MODE || "console";
  if (mode === "ethereal") {
    console.log("Email preview:", nodemailer.getTestMessageUrl(info));
  }
  if (mode === "console") {
    console.log(
      `\n--- Email (not really sent) ---\nTo: ${to}\nSubject: ${subject}\n\n${text}\n---------`,
    );
  }
  return info;
}
