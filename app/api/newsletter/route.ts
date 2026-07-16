import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  email: z.string().trim().email(),
  website: z.string().max(0).optional().or(z.literal("")),
});

// Configure NEWSLETTER_WEBHOOK_URL to forward signups to your ESP (Mailchimp,
// Klaviyo, Brevo, etc.) or CRM. Without it, submissions are logged only.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 422 });
  }
  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  const webhookUrl = process.env.NEWSLETTER_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: parsed.data.email, subscribedAt: new Date().toISOString() }),
      });
    } catch (error) {
      console.error("Newsletter webhook delivery failed:", error);
      return NextResponse.json({ ok: false, error: "Could not subscribe right now. Please try again." }, { status: 502 });
    }
  } else {
    console.info("Newsletter signup (no NEWSLETTER_WEBHOOK_URL configured):", parsed.data.email);
  }

  return NextResponse.json({ ok: true });
}
