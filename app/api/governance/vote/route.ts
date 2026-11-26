import { NextResponse, type NextRequest } from "next/server"
import { castVote } from "@/lib/governance"
import { attachVoterCookie, clientIp, readJsonBody, voterFrom } from "../_shared"

export const dynamic = "force-dynamic"

export async function POST(request: NextRequest) {
  const { voterId } = voterFrom(request)

  const payload = await readJsonBody(request, 1024)
  if (!payload.ok) {
    return NextResponse.json({ error: payload.error }, { status: payload.status })
  }

  const proposalId = typeof payload.data.proposalId === "string" ? payload.data.proposalId : ""
  const choice = payload.data.choice
  if (!proposalId || (choice !== "yes" && choice !== "no")) {
    return NextResponse.json({ error: "Pick yes or no." }, { status: 400 })
  }

  const result = await castVote({ proposalId, voterId, choice, ip: clientIp(request) })
  if (!result.ok) {
    return attachVoterCookie(NextResponse.json({ error: result.error }, { status: result.status }), voterId)
  }
  return attachVoterCookie(NextResponse.json({ proposal: result.snapshot }), voterId)
}
