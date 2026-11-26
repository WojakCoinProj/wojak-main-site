import { NextResponse, type NextRequest } from "next/server"
import { addComment } from "@/lib/governance"
import { attachVoterCookie, readJsonBody, voterFrom } from "../_shared"

export const dynamic = "force-dynamic"

export async function POST(request: NextRequest) {
  const { voterId } = voterFrom(request)

  const payload = await readJsonBody(request)
  if (!payload.ok) {
    return NextResponse.json({ error: payload.error }, { status: payload.status })
  }

  const proposalId = typeof payload.data.proposalId === "string" ? payload.data.proposalId : ""
  const body = typeof payload.data.body === "string" ? payload.data.body : ""
  if (!proposalId || !body.trim()) {
    return NextResponse.json({ error: "Write something first." }, { status: 400 })
  }

  const result = await addComment({ proposalId, voterId, body })
  if (!result.ok) {
    return attachVoterCookie(NextResponse.json({ error: result.error }, { status: result.status }), voterId)
  }
  return attachVoterCookie(NextResponse.json({ proposal: result.snapshot }), voterId)
}
