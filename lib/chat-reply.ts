/** Server-side reply generator; swap for an LLM call or stream. */
export async function generateAssistantReply(userMessage: string): Promise<string> {
  await new Promise((r) => setTimeout(r, 350 + Math.random() * 350))
  const preview =
    userMessage.length > 120 ? `${userMessage.slice(0, 120)}…` : userMessage
  return `You said: "${preview}"\n\n(This reply is generated on the server. Plug in your model in lib/chat-reply.ts or app/api/chat/route.ts.)`
}
