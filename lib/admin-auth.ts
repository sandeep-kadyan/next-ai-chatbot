import type { NextRequest } from "next/server"

function getHeader(req: Request, name: string) {
  return req.headers.get(name) ?? undefined
}

export function isAdminRequest(req: Request) {
  // Preferred: a static admin secret for server-to-server calls.
  const secret = process.env.ADMIN_API_SECRET
  const provided = getHeader(req, "x-admin-secret")
  if (secret && provided && provided === secret) return true

  // Dev-friendly fallback (so you can experiment without real auth):
  if (process.env.NODE_ENV === "development") {
    const adminEmail = (process.env.ADMIN_EMAIL ?? "").toLowerCase().trim()
    const demoEmail = (process.env.DEMO_USER_EMAIL ?? "jamie@example.com")
      .toLowerCase()
      .trim()
    const providedEmail = getHeader(req, "x-admin-email")?.toLowerCase().trim()
    return Boolean(
      providedEmail && adminEmail && providedEmail === adminEmail
    ) || Boolean(providedEmail && providedEmail === demoEmail)
  }

  return false
}

export async function assertAdmin(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return { ok: false as const, status: 401, error: "Unauthorized" }
  }
  return { ok: true as const }
}

