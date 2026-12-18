import crypto from "node:crypto";
import { NextResponse } from "next/server";

interface ContactRequestBody {
  name?: unknown;
  email?: unknown;
  archReq?: unknown;
  scale?: unknown;
  message?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let payload: ContactRequestBody;
  try {
    payload = (await request.json()) as ContactRequestBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const archReq =
    typeof payload.archReq === "string" ? payload.archReq.trim() : "";
  const scale = typeof payload.scale === "string" ? payload.scale.trim() : "";
  const message =
    typeof payload.message === "string" ? payload.message.trim() : "";

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      {
        ok: false,
        error: "Company or venue name must be between 2 and 120 characters.",
      },
      { status: 400 }
    );
  }

  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please provide a valid work email address (max 254 characters).",
      },
      { status: 400 }
    );
  }

  if (!archReq || archReq.length > 120 || !scale || scale.length > 120) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Please select a valid service track and deployment scale (max 120 characters).",
      },
      { status: 400 }
    );
  }

  if (message.length < 5 || message.length > 5000) {
    return NextResponse.json(
      {
        ok: false,
        error: "Project brief must be between 5 and 5000 characters.",
      },
      { status: 400 }
    );
  }

  const referenceId = `FIG-${crypto
    .randomUUID()
    .replace(/-/g, "")
    .slice(0, 8)
    .toUpperCase()}`;
  const receivedAt = new Date().toISOString();

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (webhookUrl && /^https?:\/\//.test(webhookUrl)) {
    try {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId,
          receivedAt,
          name,
          email,
          archReq,
          scale,
          message,
        }),
      });
      if (!upstream.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: "Unable to forward inquiry to intake webhook. Please retry.",
          },
          { status: 502 }
        );
      }
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error: "Network error while forwarding inquiry. Please retry.",
        },
        { status: 502 }
      );
    }
  }

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      receivedAt,
      track: archReq,
    },
    { status: 200 }
  );
}
