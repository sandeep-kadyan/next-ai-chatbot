import type { Message, Thread } from "@prisma/client"

import { prisma } from "@/lib/prisma"
import { CHAT_THREADS, type ChatThread } from "@/lib/threads"

export function threadToChatThread(
  t: Thread & { messages: Message[] }
): ChatThread {
  return {
    id: t.id,
    title: t.title,
    preview: t.preview,
    messages: t.messages.map((m) => ({
      id: m.id,
      role: m.role as "user" | "assistant",
      content: m.content,
    })),
  }
}

/** Replaces all threads with the static demo seed (destructive). */
export async function seedDemoThreads(): Promise<void> {
  await prisma.message.deleteMany()
  await prisma.thread.deleteMany()

  for (const seed of CHAT_THREADS) {
    await prisma.thread.create({
      data: {
        id: seed.id,
        title: seed.title,
        preview: seed.preview,
        messages: {
          create: seed.messages.map((m) => ({
            id: `${seed.id}:${m.id}`,
            role: m.role,
            content: m.content,
          })),
        },
      },
    })
  }
}

export async function ensureThreadsNotEmpty(): Promise<void> {
  if (process.env.DISABLE_AUTO_SEED === "1") return
  const n = await prisma.thread.count()
  if (n === 0) {
    await seedDemoThreads()
  }
}
