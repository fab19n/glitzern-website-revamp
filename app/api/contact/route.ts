// app/api/contact/route.ts
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { getMongoClient } from "@/lib/mongodb";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  const { name, email, project, message, captchaToken } = await req.json();

  // ── 1. Validate required fields ──────────────────────────────────────────
  if (!name || !email || !message || !captchaToken) {
    return NextResponse.json(
      { error: "Missing required fields." },
      { status: 400 }
    );
  }

  // ── 2. Verify hCaptcha token ──────────────────────────────────────────────
  const captchaRes = await fetch("https://hcaptcha.com/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      secret:   process.env.HCAPTCHA_SECRET_KEY!,
      response: captchaToken,
    }).toString(),
  });

  const captchaData = await captchaRes.json();

  if (!captchaData.success) {
    return NextResponse.json(
      { error: "CAPTCHA verification failed. Please try again." },
      { status: 400 }
    );
  }

  // ── 3. Save to MongoDB ────────────────────────────────────────────────────
  try {
    const client = await getMongoClient();
    const db     = client.db(process.env.MONGODB_DB_NAME ?? "glitzern");

    await db.collection("enquiries").insertOne({
      name,
      email,
      project: project || null,
      message,
      createdAt: new Date(),
      status: "new",
    });
  } catch (err) {
    console.error("[contact/route] MongoDB error:", err);
    return NextResponse.json(
      { error: "Failed to save enquiry. Please try again." },
      { status: 500 }
    );
  }

  // ── 4. Send email via Resend ──────────────────────────────────────────────
  const { error: resendError } = await resend.emails.send({
    // ⚠️ Before go-live: change to a verified sender on glitzerntechnology.com
    from:    "Glitzern Website <onboarding@resend.dev>",
    to:      process.env.CONTACT_EMAIL!,
    replyTo: email,
    subject: `New enquiry from ${name}${project ? ` — ${project}` : ""}`,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#1B2B6E">
        <div style="background:#1B2B6E;padding:24px 32px;border-radius:12px 12px 0 0">
          <h2 style="color:#fff;margin:0;font-size:20px">New enquiry — Glitzern Website</h2>
        </div>
        <div style="border:1px solid #DDE3F5;border-top:none;padding:32px;border-radius:0 0 12px 12px">
          <table style="width:100%;border-collapse:collapse">
            <tr>
              <td style="padding:10px 0;font-weight:600;width:140px;vertical-align:top;color:#7080A8;font-size:13px;text-transform:uppercase;letter-spacing:.06em">Name</td>
              <td style="padding:10px 0;font-size:15px">${name}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;font-weight:600;vertical-align:top;color:#7080A8;font-size:13px;text-transform:uppercase;letter-spacing:.06em">Email</td>
              <td style="padding:10px 0;font-size:15px"><a href="mailto:${email}" style="color:#00AEEF">${email}</a></td>
            </tr>
            ${project ? `
            <tr>
              <td style="padding:10px 0;font-weight:600;vertical-align:top;color:#7080A8;font-size:13px;text-transform:uppercase;letter-spacing:.06em">Project type</td>
              <td style="padding:10px 0;font-size:15px">${project}</td>
            </tr>` : ""}
            <tr>
              <td style="padding:10px 0;font-weight:600;vertical-align:top;color:#7080A8;font-size:13px;text-transform:uppercase;letter-spacing:.06em">Message</td>
              <td style="padding:10px 0;font-size:15px;line-height:1.6;white-space:pre-wrap">${message}</td>
            </tr>
          </table>
          <div style="margin-top:28px;padding-top:20px;border-top:1px solid #DDE3F5;font-size:12px;color:#7080A8">
            Sent from the contact form on glitzerntechnology.com
          </div>
        </div>
      </div>
    `,
  });

  if (resendError) {
    console.error("[contact/route] Resend error:", resendError);
    // Enquiry already saved to DB — don't fail the request.
  }

  return NextResponse.json({ success: true });
}