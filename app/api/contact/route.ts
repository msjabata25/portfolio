import { NextResponse } from "next/server";
import { Resend } from "resend";
import { isValidEmail, sanitizeContactInput } from "@/lib/contact";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = sanitizeContactInput(String(body.email ?? ""), 320);
    const message = sanitizeContactInput(String(body.message ?? ""), 2000);

    if (!email || !isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 },
      );
    }

    if (!message || message.length < 3) {
      return NextResponse.json(
        { error: "Message must be at least 3 characters." },
        { status: 400 },
      );
    }

    const toEmail = process.env.CONTACT_TO_EMAIL;
    const fromEmail = process.env.RESEND_FROM_EMAIL;

    if (!resend || !toEmail || !fromEmail) {
      return NextResponse.json(
        {
          error:
            "Email service is not configured. Add RESEND_API_KEY, CONTACT_TO_EMAIL, and RESEND_FROM_EMAIL to your environment.",
        },
        { status: 503 },
      );
    }

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      subject: `Portfolio message from ${email}`,
      text: [
        "New message from your portfolio terminal.",
        "",
        `From: ${email}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <h2>New portfolio message</h2>
        <p><strong>From:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p style="white-space: pre-wrap;">${message.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
      `,
    });

    if (error) {
      return NextResponse.json(
        { error: error.message || "Failed to send email." },
        { status: 502 },
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Unexpected server error. Please try again." },
      { status: 500 },
    );
  }
}
