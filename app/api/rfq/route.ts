import { NextResponse } from "next/server";
import { rfqSchema } from "@/lib/rfq-schema";

// Configure RFQ_WEBHOOK_URL in your environment (e.g. a Zapier/Make webhook,
// or a transactional email provider endpoint) to route submissions to your
// inbox or CRM. Without it, submissions are validated and logged only.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const parsed = rfqSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid submission." },
      { status: 422 }
    );
  }

  if (parsed.data.website) {
    // Honeypot triggered - silently accept without processing.
    return NextResponse.json({ ok: true });
  }

  const { website: _honeypot, ...submission } = parsed.data;
  const webhookUrl = process.env.RFQ_WEBHOOK_URL;

  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...submission, submittedAt: new Date().toISOString() }),
      });
    } catch (error) {
      console.error("RFQ webhook delivery failed:", error);
      return NextResponse.json(
        { ok: false, error: "We could not deliver your request. Please try again or email us directly." },
        { status: 502 }
      );
    }
  } else {
    console.info("RFQ submission received (no RFQ_WEBHOOK_URL configured):", submission);
  }

  return NextResponse.json({ ok: true });
}
