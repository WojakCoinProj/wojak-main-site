import { NextResponse, type NextRequest } from "next/server"
import { getSnapshot } from "@/lib/governance"
import { attachVoterCookie, voterFrom } from "./_shared"

export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  const { voterId, isNew } = voterFrom(request)
  const proposals = await getSnapshot(isNew ? null : voterId)
  const response = NextResponse.json({ proposals })
  response.headers.set("cache-control", "no-store")
  return attachVoterCookie(response, voterId)
}
