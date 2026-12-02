import { NextResponse } from "next/server";
import { profile } from "@/lib/data/profile";

interface ContactPayload {
  name?: string;
  email?: string;
  scope?: string;
  subject?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const scope = body.scope?.trim() || "UI/UX Design";
    const subject = body.subject?.trim() || "Portfolio Inquiry";
    const message = body.message?.trim() || "";

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 20) {
      return NextResponse.json(
        { error: "Please complete all required fields cleanly." },
        { status: 400 }
      );
    }

    const recipient = profile.email;
    const formattedSubject = `[Portfolio · ${scope}] ${subject} — from ${name}`;

    // 1. If Resend API key is set in .env.local, send directly via Resend
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>",
          to: [recipient],
          reply_to: email,
          subject: formattedSubject,
          text: `Name: ${name}\nEmail: ${email}\nScope: ${scope}\nTopic: ${subject}\n\nMessage:\n${message}`,
        }),
      });

      if (res.ok) {
        return NextResponse.json({ ok: true, provider: "resend", recipient });
      }
    }

    // 2. Otherwise relay via FormSubmit directly to sahil.jadwani2003@gmail.com
    const origin = request.headers.get("origin") || "http://localhost:3000";
    const formSubmitRes = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: origin,
        Referer: `${origin}/contact`,
      },
      body: JSON.stringify({
        name,
        email,
        _replyto: email,
        _subject: formattedSubject,
        scope,
        topic: subject,
        message,
        _template: "table",
      }),
    });

    if (formSubmitRes.ok) {
      const data = await formSubmitRes.json().catch(() => ({}));
      return NextResponse.json({
        ok: true,
        provider: "formsubmit",
        recipient,
        needsActivation: Boolean(
          typeof data?.message === "string" &&
            data.message.toLowerCase().includes("confirm")
        ),
      });
    }

    return NextResponse.json(
      {
        ok: false,
        error: "Relay unavailable right now. Please send via your email app below.",
        recipient,
      },
      { status: 502 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to send inquiry right now. Please try direct email.",
        recipient: profile.email,
      },
      { status: 500 }
    );
  }
}
