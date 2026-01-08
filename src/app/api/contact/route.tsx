import nodemailer from "nodemailer";

export async function POST(req: Request) {
  const { name, email, phone, message } = await req.json();

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "akashnadukkandy918@gmail.com",
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  await transporter.verify(); // 🔍 catches auth issues early

  await transporter.sendMail({
    from: `"Portfolio Contact" <akashnadukkandy918@gmail.com>`,
    to: "akashnadukkandy918@gmail.com",
    subject: `New Contact Message from ${name}`,
    text: `
Name: ${name}
Email: ${email}
Phone: ${phone}

Message:
${message}
`,
  });

  return Response.json({ success: true });
}
console.log("APP PASSWORD:", process.env.GMAIL_APP_PASSWORD);
