import { NextResponse } from "next/server";

/**
 * API-ready contact endpoint stub.
 * Future: forward validated payloads to email provider / n8n webhook.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body || typeof body !== "object") {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    status: "accepted_stub",
    message:
      "Contact API stub ready for email/n8n integration. No message was delivered.",
  });
}
