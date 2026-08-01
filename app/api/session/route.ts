import { NextResponse } from "next/server"

import { getDemoSession } from "@/lib/auth-session"

export function GET() {
  return NextResponse.json(getDemoSession())
}
