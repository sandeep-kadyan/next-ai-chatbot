import { NextResponse } from "next/server"

import { prisma } from "@/lib/prisma"

const MAX_MESSAGE = 8000

function assertFeedbackSecret(req: Request): boolean {
  const secret = process.env.FEEDBACK_ROUTE_SECRET
  if (!secret) return true
  return req.headers.get("x-feedback-secret") === secret
}

export async function POST(req: Request) {
  if (!assertFeedbackSecret(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 })
  }

  const message =
    typeof (body as { message?: unknown }).message === "string"
      ? (body as { message: string }).message.trim()
      : ""

  if (message.length < 3) {
    return NextResponse.json(
      { error: "Please enter at least a few characters." },
      { status: 400 }
    )
  }
  if (message.length > MAX_MESSAGE) {
    return NextResponse.json({ error: "Message too long" }, { status: 400 })
  }

  const emailRaw = (body as { email?: unknown }).email
  const email =
    typeof emailRaw === "string" ? emailRaw.trim().slice(0, 320) : ""

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 })
  }

  try {
    await prisma.feedback.create({
      data: {
        email: email || null,
        message,
      },
    })
  } catch (e) {
    console.error("[POST /api/feedback]", e)
    return NextResponse.json(
      { error: "Could not save feedback" },
      { status: 500 }
    )
  }

  if (process.env.NODE_ENV === "development") {
    console.info("[feedback]", { email: email || undefined, len: message.length })
  }

  return NextResponse.json({ ok: true })
}
