import type { NextRequest, NextResponse } from "next/server"
import { newVoterId } from "@/lib/governance"

export const VOTER_COOKIE = "wjk_voter"

/** Reads the caller's voter id, minting one if this is their first visit. */
export function voterFrom(request: NextRequest): { voterId: string; isNew: boolean } {
  const existing = request.cookies.get(VOTER_COOKIE)?.value
  if (existing && /^[a-f0-9]{48}$/.test(existing)) return { voterId: existing, isNew: false }
  return { voterId: newVoterId(), isNew: true }
}

export function attachVoterCookie<T extends NextResponse>(response: T, voterId: string): T {
  response.cookies.set(VOTER_COOKIE, voterId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  })
  return response
}

/**
 * Reads a JSON body with a hard ceiling. A comment is capped at 1000 chars, so
 * 8 KB is generous; anything larger is refused before it is parsed or buffered.
 */
export async function readJsonBody(
  request: NextRequest,
  maxBytes = 8 * 1024,
): Promise<{ ok: true; data: Record<string, unknown> } | { ok: false; error: string; status: number }> {
  const declared = Number(request.headers.get("content-length") ?? "")
  if (Number.isFinite(declared) && declared > maxBytes) {
    return { ok: false, error: "Payload too large.", status: 413 }
  }

  const raw = await request.text()
  if (raw.length > maxBytes) return { ok: false, error: "Payload too large.", status: 413 }

  try {
    const parsed = JSON.parse(raw)
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return { ok: false, error: "Malformed request.", status: 400 }
    }
    return { ok: true, data: parsed as Record<string, unknown> }
  } catch {
    return { ok: false, error: "Malformed request.", status: 400 }
  }
}

export function clientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) return forwarded.split(",")[0]!.trim()
  return request.headers.get("x-real-ip")?.trim() || "unknown"
}
