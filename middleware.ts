import { NextResponse, type NextRequest } from "next/server"

/*
 * A strict, nonce-based Content-Security-Policy for the one part of the site
 * that renders text other people wrote. Comments are already stripped of markup
 * on the way in and escaped by React on the way out; this is the backstop that
 * makes an injected <script> inert even if both of those ever regress.
 *
 * Scoped deliberately: WojakSwap pulls in Privy/WalletConnect, which needs a far
 * looser policy, so it is left alone rather than given a CSP that permits
 * 'unsafe-inline' and protects nothing.
 */
export function middleware(request: NextRequest) {
  const nonce = crypto.randomUUID().replace(/-/g, "")

  const csp = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'`,
    // Tailwind and Next inject inline styles; style injection is not execution.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    "connect-src 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'",
    "base-uri 'self'",
    "object-src 'none'",
  ].join("; ")

  // Next reads the CSP off the request headers to stamp the nonce onto its own
  // bootstrap scripts, so it has to be set on both request and response.
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set("x-nonce", nonce)
  requestHeaders.set("content-security-policy", csp)

  const response = NextResponse.next({ request: { headers: requestHeaders } })
  response.headers.set("content-security-policy", csp)
  return response
}

export const config = {
  matcher: ["/governance"],
}
