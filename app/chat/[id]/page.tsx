import type { Metadata } from "next"

import { ChatRouteView } from "@/components/custom/chat-route-view"
import { prisma } from "@/lib/prisma"

type PageProps = {
  params: Promise<{ id: string }>
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params
  if (id === "new") {
    return { title: "New chat · Paraogle" }
  }
  try {
    const thread = await prisma.thread.findUnique({
      where: { id },
      select: { title: true },
    })
    return {
      title: thread ? `${thread.title} · Paraogle` : `Chat · Paraogle`,
    }
  } catch {
    return { title: "Chat · Paraogle" }
  }
}

export default async function ChatPage({ params }: PageProps) {
  const { id } = await params
  return <ChatRouteView routeId={id} />
}
