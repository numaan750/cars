import { createHmac, timingSafeEqual } from "crypto";
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

function verifyCaptcha(challengeId, answer) {
  if (!challengeId || !answer) return false;

  const [payload, signature, extra] = challengeId.split(".");
  if (!payload || !signature || extra) return false;

  const secret = process.env.EMAIL_APP_PASSWORD;
  if (!secret) throw new Error("EMAIL_APP_PASSWORD is not configured.");

  const expected = createHmac("sha256", secret).update(payload).digest("base64url");
  const actualBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (
    actualBuffer.length !== expectedBuffer.length ||
    !timingSafeEqual(actualBuffer, expectedBuffer)
  ) {
    return false;
  }

  try {
    const payloadData = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return (
      payloadData.exp > Date.now() &&
      typeof payloadData.code === "string" &&
      payloadData.code.length === 6 &&
      payloadData.code.toLowerCase() === answer.trim().toLowerCase()
    );
  } catch {
    return false;
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request) {
  try {
    const body = await request.json();
    const firstName = body.firstName?.trim();
    const lastName = body.lastName?.trim();
    const email = body.email?.trim();
    const phone = body.phone?.trim();
    const subject = body.subject?.trim();
    const message = body.message?.trim();

    if (
      !firstName ||
      !lastName ||
      !email ||
      !phone ||
      !subject ||
      !message
    ) {
      return NextResponse.json({ error: "Please complete all form fields." }, { status: 400 });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    if (!verifyCaptcha(body.challengeId, body.captchaAnswer)) {
      return NextResponse.json({ error: "The CAPTCHA is incorrect or expired." }, { status: 400 });
    }

    const emailUser = process.env.EMAIL_USER;
    const emailPassword = process.env.EMAIL_APP_PASSWORD;
    if (!emailUser || !emailPassword) {
      throw new Error("Email environment variables are not configured.");
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPassword,
      },
    });

    const safe = {
      firstName: escapeHtml(firstName),
      lastName: escapeHtml(lastName),
      email: escapeHtml(email),
      phone: escapeHtml(phone),
      subject: escapeHtml(subject),
      message: escapeHtml(message).replaceAll("\n", "<br />"),
    };

    await transporter.sendMail({
      from: `"CARIX Website" <${emailUser}>`,
      to: emailUser,
      replyTo: email,
      subject: `New Website Contact: ${subject}`,
      text: [
        "New Contact Form Submission",
        `Name: ${firstName} ${lastName}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Subject: ${subject}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <div style="background:#f3f4f6;padding:32px;font-family:Arial,sans-serif;color:#111827">
          <div style="max-width:680px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb">
            <div style="background:#08182f;padding:24px 28px">
              <h1 style="margin:0;color:#ffffff;font-size:22px">New Contact Form Submission</h1>
              <p style="margin:6px 0 0;color:#b8c7dc;font-size:14px">Submitted through the CARIX website</p>
            </div>
            <div style="padding:28px">
              <table style="width:100%;border-collapse:collapse">
                <tr><td style="padding:10px 0;font-weight:bold;width:140px">Name</td><td style="padding:10px 0">${safe.firstName} ${safe.lastName}</td></tr>
                <tr><td style="padding:10px 0;font-weight:bold">Email</td><td style="padding:10px 0"><a href="mailto:${safe.email}" style="color:#2563eb">${safe.email}</a></td></tr>
                <tr><td style="padding:10px 0;font-weight:bold">Phone</td><td style="padding:10px 0">${safe.phone}</td></tr>
                <tr><td style="padding:10px 0;font-weight:bold">Subject</td><td style="padding:10px 0">${safe.subject}</td></tr>
              </table>
              <div style="margin-top:18px;padding-top:18px;border-top:1px solid #e5e7eb">
                <h2 style="font-size:16px;margin:0 0 10px">Message</h2>
                <p style="margin:0;line-height:1.7;white-space:normal">${safe.message}</p>
              </div>
            </div>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form submission failed:", error);
    return NextResponse.json(
      { error: "Unable to send your message right now. Please try again." },
      { status: 500 }
    );
  }
}
