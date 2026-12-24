import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

/** Hostinger mailbox that sends the messages and receives them; it forwards to the owner. */
const MAILBOX = "admin@rtmhd.tech";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Please enter a valid email address").max(200),
  subject: z.string().min(3, "Subject must be at least 3 characters").max(200),
  message: z.string().min(10, "Message must be at least 10 characters").max(5000),
});

/** Escape user input before it goes into the HTML email body. */
function escapeHtml(input: string) {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Fixed-window rate limit, in-memory and therefore per-process. Enough to stop
 * casual spam on a single-instance pm2 deploy; swap for a shared store if this
 * ever runs on more than one node.
 */
const RATE_LIMIT = { max: 5, windowMs: 60 * 60 * 1000 };
const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimit(ip: string) {
  const now = Date.now();
  const entry = hits.get(ip);

  if (!entry || now > entry.resetAt) {
    hits.set(ip, { count: 1, resetAt: now + RATE_LIMIT.windowMs });
    return { ok: true, retryAfter: 0 };
  }

  entry.count += 1;
  if (entry.count > RATE_LIMIT.max) {
    return { ok: false, retryAfter: Math.ceil((entry.resetAt - now) / 1000) };
  }
  return { ok: true, retryAfter: 0 };
}

// Keep the map from growing without bound behind a long-lived process.
function sweep() {
  const now = Date.now();
  for (const [ip, entry] of hits) if (now > entry.resetAt) hits.delete(ip);
}

export async function POST(req: NextRequest) {
  sweep();

  // nginx sits in front of this app. Earlier X-Forwarded-For hops are whatever
  // the client sent; only the last one is appended by nginx itself, whether it
  // appends ($proxy_add_x_forwarded_for) or overwrites ($remote_addr). X-Real-IP
  // is not trusted: if nginx does not set it, the client's own value passes through.
  const ip =
    req.headers.get("x-forwarded-for")?.split(",").pop()?.trim() || "unknown";

  const limit = rateLimit(ip);
  if (!limit.ok) {
    return NextResponse.json(
      { error: "Too many messages sent. Please try again later." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } }
    );
  }

  let body: unknown;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const result = schema.safeParse(body);

  if (!result.success) {
    const errors: Record<string, string> = {};
    for (const issue of result.error.issues) {
      const key = issue.path[0] as string;
      errors[key] = issue.message;
    }
    return NextResponse.json({ errors }, { status: 422 });
  }

  const { name, email, subject, message } = result.data;

  const pass = process.env.SMTP_PASS;

  if (!pass) {
    // Without the mailbox password nothing can actually be delivered. Locally that
    // is fine and we just log it, but in production we must not tell the sender it
    // worked — a silently dropped message from a recruiter is worse than a visible
    // failure.
    if (process.env.NODE_ENV !== "production") {
      console.log("[Contact form — dev, not sent]", { name, email, subject, message });
      return NextResponse.json({ success: true, delivered: false });
    }

    console.error("[Contact form] SMTP_PASS is not set — message NOT delivered:", {
      name,
      email,
      subject,
    });
    return NextResponse.json(
      {
        error:
          "The contact form is temporarily unavailable. Please reach me on LinkedIn or by email instead.",
      },
      { status: 503 }
    );
  }

  const mailbox = process.env.SMTP_USER || MAILBOX;

  try {
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.hostinger.com",
      port: Number(process.env.SMTP_PORT) || 465,
      secure: true, // TLS from the first byte; the password never travels in clear
      auth: { user: mailbox, pass },
      // The visitor is waiting on this request, so give up well before nginx does.
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    });

    // Sent from our own mailbox, never as the visitor: their domain would refuse
    // it and it would land in spam. Pressing Reply still answers the visitor.
    await transport.sendMail({
      from: { name: "RTM-HD Contact", address: mailbox },
      to: process.env.CONTACT_TO || mailbox,
      replyTo: { name, address: email },
      subject: `[RTM-HD] ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
          <div style="font-family:sans-serif;max-width:600px;margin:0 auto">
            <h2 style="color:#0A4DFF">New message from rtmhd.tech</h2>
            <p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
            <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
            <hr style="border:1px solid #eee;margin:20px 0"/>
            <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
          </div>
        `,
    });
  } catch (err) {
    console.error("[Contact form] The mail server did not take the message:", err);
    return NextResponse.json(
      { error: "Could not send your message right now. Please try again shortly." },
      { status: 502 }
    );
  }

  return NextResponse.json({ success: true, delivered: true });
}
