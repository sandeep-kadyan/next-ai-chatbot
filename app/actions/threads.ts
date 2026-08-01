"use server"

import { seedDemoThreads } from "@/lib/thread-db"

/**
 * Used by the sidebar “Clear conversations” when THREADS_RESET_SECRET is unset.
 * If the secret is set, use POST /api/threads/reset from a trusted caller instead.
 */
export async function resetThreadsToDemoAction(): Promise<{ ok: true } | { ok: false; error: string }> {
  if (process.env.THREADS_RESET_SECRET) {
    return {
      ok: false,
      error:
        "Reset from the browser is disabled while THREADS_RESET_SECRET is set. Call POST /api/threads/reset with the secret header.",
    }
  }
  try {
    await seedDemoThreads()
    return { ok: true }
  } catch (e) {
    console.error("[resetThreadsToDemoAction]", e)
    return { ok: false, error: "Could not reset conversations" }
  }
}
