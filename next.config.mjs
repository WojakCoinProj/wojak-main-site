/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/donations", destination: "/", permanent: false },
      { source: "/donations/:path*", destination: "/", permanent: false },
    ]
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // WalletConnect (pulled in by wagmi/Privy for the WojakSwap tab) ships an
  // optional pino logger whose transports aren't used in the browser. Mark
  // them external so the bundler doesn't try to resolve them.
  webpack: (config) => {
    config.externals.push("pino-pretty", "encoding", "lokijs")
    return config
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Never let a response be re-interpreted as a different content type —
          // this is what stops a stored string from being served as script.
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
        ],
      },
      {
        // The governance API is the only endpoint accepting user-written text.
        source: "/api/governance/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store" },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
    ]
  },
}

export default nextConfig