import { randomUUID } from "node:crypto"

import { NextResponse } from "next/server"

import { generateAssistantReply } from "@/lib/chat-reply"
import { prisma } from "@/lib/prisma"
import { threadToChatThread } from "@/lib/thread-db"

const MAX_BODY = 12_000

function assertRouteSecret(req: Request): boolean {
  const secret = process.env.CHAT_ROUTE_SECRET
  if (!secret) return true
  return req.headers.get("x-chat-secret") === secret
}

export async function POST(req: Request) {
  if (!assertRouteSecret(req)) {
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

  const threadIdRaw = (body as { threadId?: unknown }).threadId
  const threadId =
    typeof threadIdRaw === "string" &&
    threadIdRaw.length > 0 &&
    threadIdRaw !== "new"
      ? threadIdRaw
      : undefined

  if (!message) {
    return NextResponse.json({ error: "Message is required" }, { status: 400 })
  }
  if (message.length > MAX_BODY) {
    return NextResponse.json({ error: "Message too long" }, { status: 400 })
  }

  try {
    if (!threadId) {
      const id = randomUUID()
      const title = message.length > 60 ? `${message.slice(0, 57)}…` : message
      const reply = await generateAssistantReply(message)

      const created = await prisma.thread.create({
        data: {
          id,
          title,
          preview: title,
          messages: {
            create: [
              { id: randomUUID(), role: "user", content: message },
              { id: randomUUID(), role: "assistant", content: reply },
            ],
          },
        },
        include: { messages: { orderBy: { createdAt: "asc" } } },
      })

      return NextResponse.json({ thread: threadToChatThread(created) })
    }

    const existing = await prisma.thread.findUnique({
      where: { id: threadId },
    })
    if (!existing) {
      return NextResponse.json({ error: "Thread not found" }, { status: 404 })
    }

    const reply = await generateAssistantReply(message)
    const preview =
      message.length > 80 ? `${message.slice(0, 77)}…` : message

    await prisma.$transaction(async (tx) => {
      await tx.message.create({
        data: {
          id: randomUUID(),
          threadId,
          role: "user",
          content: message,
        },
      })
      await tx.message.create({
        data: {
          id: randomUUID(),
          threadId,
          role: "assistant",
          content: reply,
        },
      })
      await tx.thread.update({
        where: { id: threadId },
        data: { preview },
      })
    })

    const full = await prisma.thread.findUniqueOrThrow({
      where: { id: threadId },
      include: { messages: { orderBy: { createdAt: "asc" } } },
    })

    return NextResponse.json({ thread: threadToChatThread(full) })
  } catch (e) {
    console.error("[POST /api/chat]", e)
    return NextResponse.json(
      { error: "Could not complete chat request" },
      { status: 500 }
    )
  }
}
