"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeftRight, ExternalLink, Puzzle, Send, AlertTriangle, Wallet, Clock, ScanLine, BookOpen, TrendingUp, ShieldCheck, Lock, Coins } from "lucide-react"
import Link from "next/link"
import { SectionHeading, Panel } from "@/components/ui/panel"

const BRIDGE_PORTAL_URL = "https://wojakcoin-bridge.dedoo.xyz"
const BRIDGE_GUIDE_URL = "https://wojakcoin-bridge.dedoo.xyz/guide"
const WWOJAK_BASE_CONTRACT = "0x867340cfc92a771cd3cffcff056a84490cade7c0"

// Live price comes from /api/wwojak-price (server-side proxy: GeckoTerminal →
// Dexscreener fallback). The chart link points at Dexscreener's token page.
const WWOJAK_PRICE_API = "/api/wwojak-price"
const DEXSCREENER_CHART_URL =
  "https://dexscreener.com/base/0x867340cFC92a771cd3cFFCfF056a84490cAde7C0"

function formatPrice(p: number): string {
  if (p >= 1)
    return p.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 4 })
  return p.toLocaleString("en-US", { minimumFractionDigits: 4, maximumFractionDigits: 6 })
}

function WWojakPriceCard() {
  const [priceUsd, setPriceUsd] = useState<number | null>(null)
  const [change24h, setChange24h] = useState<number | null>(null)
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading")

  useEffect(() => {
    let active = true
    const load = async () => {
      try {
        const res = await fetch(WWOJAK_PRICE_API, { cache: "no-store" })
        const data = await res.json()
        if (typeof data?.priceUsd !== "number") throw new Error("no price")
        if (!active) return
        setPriceUsd(data.priceUsd)
        setChange24h(typeof data.change24h === "number" ? data.change24h : null)
        setStatus("ok")
      } catch {
        if (active) setStatus("error")
      }
    }
    load()
    const id = setInterval(load, 60000)
    return () => {
      active = false
      clearInterval(id)
    }
  }, [])

  const up = change24h !== null && change24h >= 0

  return (
    <Panel title="Live price" headerRight="live" emphasis bodyClassName="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0 rounded-sm border border-border bg-input/40 p-3 text-primary">
            <TrendingUp className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-accent">$wWojakcoin price (Base)</p>
            {status === "ok" ? (
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="font-sans text-2xl font-bold text-primary">
                  ${priceUsd !== null ? formatPrice(priceUsd) : ""}
                </span>
                {change24h !== null && (
                  <span className={`font-sans text-sm font-medium ${up ? "text-primary" : "text-destructive"}`}>
                    {up ? "▲" : "▼"} {Math.abs(change24h).toFixed(2)}% 24h
                  </span>
                )}
              </div>
            ) : status === "loading" ? (
              <span className="font-sans text-2xl font-bold text-muted-foreground">Loading…</span>
            ) : (
              <span className="font-sans text-sm text-muted-foreground">
                Price unavailable — check Dexscreener
              </span>
            )}
          </div>
        </div>
        <Button variant="outline" size="sm" className="gap-2" asChild>
          <a href={DEXSCREENER_CHART_URL} target="_blank" rel="noopener noreferrer">
            View chart
            <ExternalLink className="h-4 w-4" />
          </a>
        </Button>
      </div>
      <p className="font-sans text-xs text-muted-foreground">
        live on-chain price · wWojakcoin/ETH pool on Base · refreshes every 60s
      </p>
    </Panel>
  )
}

// Proof-of-reserve: native WJK locked in custody vs. wWojakcoin minted on Base.
const BRIDGE_RESERVE_API = "/api/bridge-reserve"
const RESERVE_DASHBOARD_URL = "https://wojakcoin-bridge.dedoo.xyz/reserve"
const WJK_EXPLORER_ADDRESS = "https://mempool.wojakcoin.cash/address/"
const BASESCAN_TOKEN_URL =
  "https://basescan.org/token/0x867340cfc92a771cd3cffcff056a84490cade7c0"

type ReserveData = {
  ok: boolean
  wrappedSupply: number | null
  nativeLocked: number | null
  delta: number | null
  backedPct: number | null
  status: string | null
  custodyAddress: string | null
  feeBps: number | null
  utxoCount: number | null
}

function fmtAmount(n: number | null): string {
  if (n == null) return "—"
  return n.toLocaleString("en-US", { maximumFractionDigits: 2 })
}

function BridgeReserveCard() {
  const [data, setData] = useState<ReserveData | null>(null)
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading")

  useEffect(() => {
    let active = true
    const load = async () => {
      try {
        const res = await fetch(BRIDGE_RESERVE_API, { cache: "no-store" })
        const d = await res.json()
        if (!active) return
        if (!d?.ok || typeof d.wrappedSupply !== "number" || typeof d.nativeLocked !== "number") {
          setData(null)
          setStatus("error")
          return
        }
        setData(d)
        setStatus("ok")
      } catch {
        if (active) setStatus("error")
      }
    }
    load()
    const id = setInterval(load, 60000)
    return () => {
      active = false
      clearInterval(id)
    }
  }, [])

  const backed = data?.backedPct ?? null
  const fullyBacked = backed != null && backed >= 99.5 // small tolerance for timing skew
  const surplus = data?.delta != null && data.delta >= 0
  const fillPct = backed == null ? 0 : Math.max(0, Math.min(backed, 100))

  return (
    <Panel
      title="Proof of reserve"
      headerRight={status === "ok" && backed != null ? (fullyBacked ? "1:1 backed" : "alert") : "reserve"}
      bodyClassName="space-y-0"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-sm border border-border bg-input/40 p-2 text-primary">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-sans text-lg font-semibold text-primary">Proof of Reserve</h3>
            <p className="font-sans text-xs text-muted-foreground">
              Native WJK locked vs. wWojakcoin minted
            </p>
          </div>
        </div>
        {status === "ok" && backed != null && (
          <Badge
            variant="outline"
            className={`font-sans ${
              fullyBacked
                ? "border-primary/40 text-primary"
                : "border-destructive/40 text-destructive"
            }`}
          >
            {fullyBacked ? "● Fully backed" : "● Under-collateralized"}
          </Badge>
        )}
      </div>
      <div className="pt-6">
        {status === "loading" ? (
          <p className="font-sans text-sm text-muted-foreground">Loading reserve data…</p>
        ) : status === "error" || !data ? (
          <p className="font-sans text-sm text-muted-foreground">
            Live reserve data is unavailable right now.{" "}
            <a
              href={RESERVE_DASHBOARD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              View the bridge reserve dashboard
            </a>
            .
          </p>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-sm border border-border bg-card/40 px-4 py-3 transition-colors hover:border-primary/50">
                <div className="flex items-center gap-1.5 font-sans text-xs text-accent">
                  <Lock className="h-3.5 w-3.5 text-primary" /> Native WJK locked (custody)
                </div>
                <p className="mt-1 break-all font-mono text-2xl font-bold text-primary">{fmtAmount(data.nativeLocked)}</p>
                <p className="font-sans text-xs text-muted-foreground">WJK</p>
              </div>
              <div className="rounded-sm border border-border bg-card/40 px-4 py-3 transition-colors hover:border-primary/50">
                <div className="flex items-center gap-1.5 font-sans text-xs text-accent">
                  <Coins className="h-3.5 w-3.5 text-primary" /> wWojakcoin minted (Base)
                </div>
                <p className="mt-1 break-all font-mono text-2xl font-bold text-primary">{fmtAmount(data.wrappedSupply)}</p>
                <p className="font-sans text-xs text-muted-foreground">wWJK · total supply</p>
              </div>
            </div>

            <div className="mt-5">
              <div className="mb-1.5 flex items-baseline justify-between">
                <span className="font-sans text-sm font-medium text-muted-foreground">Peg check</span>
                <span className={`font-sans text-sm font-bold ${fullyBacked ? "text-primary" : "text-destructive"}`}>
                  {backed != null ? `${backed.toFixed(2)}% backed` : "—"}
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-sm border border-border bg-muted">
                <div
                  className={`h-full ${fullyBacked ? "bg-primary" : "bg-destructive"}`}
                  style={{ width: `${fillPct}%` }}
                />
              </div>
              {data.delta != null && (
                <p className="mt-2 font-sans text-xs text-muted-foreground">
                  {surplus ? (
                    <span className="font-medium text-primary">
                      Surplus +{fmtAmount(data.delta)} WJK
                    </span>
                  ) : (
                    <span className="font-medium text-destructive">
                      Deficit {fmtAmount(data.delta)} WJK
                    </span>
                  )}{" "}
                  — every wWJK is backed 1:1 by native WJK held in bridge custody
                  {surplus ? ", with a reserve buffer on top" : ""}.
                </p>
              )}
            </div>

            <div className="mt-5 grid gap-3 font-sans text-sm sm:grid-cols-2">
              {data.custodyAddress && (
                <div className="rounded-sm border border-border bg-card/40 px-3 py-2 transition-colors hover:border-primary/50">
                  <div className="mb-0.5 font-sans text-xs text-accent">
                    Custody address (multisig)
                  </div>
                  <a
                    href={`${WJK_EXPLORER_ADDRESS}${data.custodyAddress}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all font-mono text-xs text-primary hover:underline"
                  >
                    {data.custodyAddress}
                  </a>
                </div>
              )}
              <div className="rounded-sm border border-border bg-card/40 px-3 py-2 transition-colors hover:border-primary/50">
                <div className="mb-0.5 font-sans text-xs text-accent">Backed by</div>
                <div className="font-sans text-xs text-muted-foreground">
                  {data.utxoCount != null ? `${data.utxoCount} on-chain UTXOs` : "on-chain UTXOs"}
                  {data.feeBps != null ? ` · ${(data.feeBps / 100).toFixed(2)}% bridge fee` : ""}
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
              <a
                href={RESERVE_DASHBOARD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-primary hover:underline"
              >
                Full proof-of-reserve dashboard <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={BASESCAN_TOKEN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-primary hover:underline"
              >
                Verify wWJK contract on BaseScan <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </>
        )}
        <p className="mt-4 font-sans text-[11px] text-muted-foreground">
          Live from the bridge reserve endpoint · refreshes every 60s. wWojakcoin is a standard
          ERC-20 wrapper — no mint backdoor or transfer tax; minting is gated 1:1 on verified WJK
          deposits.
        </p>
      </div>
    </Panel>
  )
}

const bridgeFacts = [
  { label: "Bridge fee", value: "0.5% (1% max)" },
  { label: "Minimum", value: "2 WJK / 2 wWJK" },
  { label: "Deposit time", value: "20 confirmations (~40 min)" },
  { label: "Withdrawal time", value: "~15–30 min" },
  { label: "Security", value: "2-of-3 relayers" },
  { label: "Max wWJK supply", value: "44,000,000" },
]

const storageWallets = [
  {
    name: "MetaMask",
    description: "Add the Base network and import the $wWojakcoin token contract to hold it in MetaMask.",
    url: "https://metamask.io",
    cta: "Get MetaMask",
  },
  {
    name: "Phantom",
    description: "Multi-chain wallet with Base / Ethereum support — store and manage your $wWojakcoin.",
    url: "https://phantom.com",
    cta: "Get Phantom",
  },
]

const tradeLinks = [
  {
    name: "Dexscreener",
    description: "Live $wWojakcoin price, charts, and liquidity on Base.",
    url: "https://dexscreener.com/base/0x867340cFC92a771cd3cFFCfF056a84490cAde7C0",
    cta: "View on Dexscreener",
  },
  {
    name: "Uniswap",
    description: "Swap $wWojakcoin against ETH and other Base tokens on Uniswap.",
    url: "https://app.uniswap.org/explore/tokens/base/0x867340cfc92a771cd3cffcff056a84490cade7c0",
    cta: "Trade on Uniswap",
  },
]

// Deposit flow (WJK → wWojakcoin), following the official bridge guide.
const steps = [
  {
    icon: Puzzle,
    title: "Connect & enter amount",
    body: "Open the bridge portal and connect your EVM wallet (e.g. MetaMask). Enter the amount — the portal generates OP_RETURN metadata containing your EVM address so wWJK routes to you automatically.",
  },
  {
    icon: Send,
    title: "Send WJK to the custody address",
    body: "Send native WJK to the bridge custody address shown in the portal, with the OP_RETURN metadata attached. Use a self-custody wallet only — never an exchange address.",
    links: [
      {
        label: "Get the Wojak Wallet Extension",
        url: "https://github.com/reallyshadydev/wojak-wallet-extension/releases/latest",
      },
      {
        label: "Use Dedoo (compatible wallet)",
        url: "https://t.me/dedooxyz",
      },
      {
        label: "Get the Android app (APK)",
        url: "https://github.com/WojakCoinProj/wjk-mobile-wallet/releases/latest",
      },
    ],
  },
  {
    icon: ScanLine,
    title: "Confirm your send",
    body: "Click “I’ve Sent” in the portal. It scans the Wojakcoin chain and matches your OP_RETURN to your EVM address — no TXID entry needed.",
  },
  {
    icon: Clock,
    title: "Wait for confirmations",
    body: "Wait for 20 WJK confirmations — Wojak's coinbase/mining maturity, about 40 minutes at 2-minute blocks. Relayers independently verify the deposit (minimum 2 WJK).",
  },
  {
    icon: ArrowLeftRight,
    title: "Claim your wWojakcoin",
    body: "Claim in the portal to mint wWJK to your wallet on Base, minus the 0.5% bridge fee (you pay EVM gas).",
  },
]

export function BridgeSection() {
  return (
    <section className="w-full">
      <div className="mx-auto px-4 max-w-7xl">
        <div className="mx-auto mb-16 max-w-3xl">
          <SectionHeading kicker="Bridge" title="Bridge" />
          <p className="mt-4 text-center font-sans text-base text-muted-foreground text-pretty md:text-lg">
            Bridge your $WJK over to $wWojakcoin on Base-ETH anytime.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6 mb-12">
          {/* Live price */}
          <WWojakPriceCard />

          {/* Proof of reserve — native WJK locked vs wWJK minted + peg check */}
          <BridgeReserveCard />

          {/* Open bridge portal */}
          <Panel title="Bridge portal" headerRight="exec" emphasis>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 rounded-sm border border-border bg-input/40 p-3 text-primary">
                  <ArrowLeftRight className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-sans text-lg font-semibold text-primary">WJK ↔ wWojakcoin Bridge</h3>
                  <p className="font-sans text-sm text-muted-foreground">
                    Move WojakCoin between the WJK chain and Base-ETH.
                  </p>
                </div>
              </div>
              <Button className="gap-2 shrink-0" asChild>
                <a href={BRIDGE_PORTAL_URL} target="_blank" rel="noopener noreferrer">
                  Open Bridge Portal
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </Panel>

          {/* Store $wWojakcoin */}
          <div>
            <h3 className="mb-2 text-center font-sans text-2xl font-semibold text-primary">Store $wWojakcoin</h3>
            <p className="mx-auto mb-4 max-w-2xl text-center font-sans text-sm text-muted-foreground leading-relaxed">
              $wWojakcoin is an ERC-20 token on Base-ETH, so it&apos;s held in EVM wallets like
              MetaMask and Phantom. Import it using the token contract below.
            </p>
            <div className="mx-auto mb-6 max-w-xl rounded-sm border border-border bg-card/40 px-4 py-3 text-center transition-colors hover:border-primary/50">
              <span className="font-sans text-xs text-accent">$wWojakcoin token contract (Base)</span>
              <p className="mt-1 break-all font-mono text-xs text-primary sm:text-sm">{WWOJAK_BASE_CONTRACT}</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {storageWallets.map((sw, index) => (
                <Card key={index} className="rounded-sm border border-border bg-card/40 transition-colors hover:border-primary/50">
                  <CardHeader className="bg-muted/40">
                    <div className="flex items-center gap-3">
                      <div className="rounded-sm border border-border bg-input/40 p-2 text-primary">
                        <Wallet className="h-5 w-5" />
                      </div>
                      <CardTitle className="font-sans text-xl text-primary">{sw.name}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-4 pt-6">
                    <p className="font-sans text-sm text-muted-foreground leading-relaxed">{sw.description}</p>
                    <Button variant="outline" className="mt-auto w-full gap-2" asChild>
                      <a href={sw.url} target="_blank" rel="noopener noreferrer">
                        {sw.cta}
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Trade here */}
          <div>
            <h3 className="mb-4 text-center font-sans text-2xl font-semibold text-primary">Trade $wWojakcoin</h3>
            <div className="grid gap-6 sm:grid-cols-2">
              {tradeLinks.map((link, index) => (
                <Card key={index} className="rounded-sm border border-border bg-card/40 transition-colors hover:border-primary/50">
                  <CardHeader className="bg-muted/40">
                    <CardTitle className="font-sans text-xl text-primary">{link.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-4 pt-6">
                    <p className="font-sans text-sm text-muted-foreground leading-relaxed">{link.description}</p>
                    <Button className="mt-auto w-full gap-2" asChild>
                      <a href={link.url} target="_blank" rel="noopener noreferrer">
                        {link.cta}
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* How to bridge */}
          <Panel title="How to bridge" headerRight="deposit">
            <p className="mb-5 font-sans text-sm">
              <span className="text-foreground">WJK → wWojakcoin (deposit)</span>
            </p>
            <ol className="space-y-6">
              {steps.map((step, index) => {
                const Icon = step.icon
                return (
                  <li key={index} className="flex gap-4">
                    <div className="flex flex-shrink-0 flex-col items-center">
                      <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-primary/40 bg-input/40 font-sans font-bold text-primary">
                        {index + 1}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="mb-1 flex items-center gap-2">
                        <Icon className="h-4 w-4 text-primary" />
                        <h4 className="font-sans font-semibold text-primary">{step.title}</h4>
                      </div>
                      <p className="font-sans text-sm text-muted-foreground leading-relaxed">{step.body}</p>
                      {step.links && step.links.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                          {step.links.map((l, i) => (
                            <Link
                              key={i}
                              href={l.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-primary hover:underline"
                            >
                              {l.label}
                              <ExternalLink className="h-3.5 w-3.5" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </li>
                )
              })}
            </ol>

            {/* Reverse direction */}
            <div className="mt-6 rounded-sm border border-border bg-card/40 p-4 transition-colors hover:border-primary/50">
              <div className="mb-1 flex items-center gap-2">
                <ArrowLeftRight className="h-4 w-4 text-primary" />
                <h4 className="font-sans text-sm font-semibold text-primary">Going back: wWojakcoin → WJK</h4>
              </div>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                In the portal, approve the bridge and initiate a withdrawal to your WJK address.
                Relayers (2-of-3) verify it on-chain and pay out native WJK, minus the bridge fee
                and a small network fee — typically in 15–30 minutes.
              </p>
            </div>

            <Button variant="outline" className="mt-6 w-full gap-2" asChild>
              <a href={BRIDGE_GUIDE_URL} target="_blank" rel="noopener noreferrer">
                <BookOpen className="h-4 w-4" />
                Read the full bridge guide
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </Panel>

          {/* Key details */}
          <Panel title="Key details" headerRight="config">
            <dl className="grid gap-4 sm:grid-cols-2">
              {bridgeFacts.map((fact, index) => (
                <div key={index} className="flex flex-col rounded-sm border border-border bg-card/40 px-4 py-3 transition-colors hover:border-primary/50">
                  <dt className="font-sans text-xs text-accent">{fact.label}</dt>
                  <dd className="font-sans font-semibold text-primary">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Panel>

          {/* Safety note */}
          <Panel title="Safety first" headerRight="warning">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 rounded-sm border border-accent/40 bg-input/40 p-3 text-accent">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <div>
                <h3 className="mb-2 font-sans text-lg font-semibold text-accent">Bridge safely</h3>
                <ul className="list-disc space-y-2 pl-4 font-sans text-sm text-muted-foreground leading-relaxed marker:text-accent">
                  <li>
                    The portal is in testing (Phase 1). Bridge a small amount first before sending a
                    larger transfer.
                  </li>
                  <li>
                    Use a self-custody wallet only — never send WJK from or to an exchange address.
                  </li>
                  <li>
                    Verify the custody address shown in the portal against official announcements,
                    and confirm you&apos;re on{" "}
                    <span className="font-sans text-primary">wojakcoin-bridge.dedoo.xyz</span> before sending.
                  </li>
                  <li>Withdrawals are irreversible — triple-check your WJK destination address.</li>
                  <li>
                    Phase 1 uses a trusted 2-of-3 relayer set run by the Wojakcoin dev team (not yet
                    trustless).
                  </li>
                  <li>Never share your private keys or seed phrase.</li>
                </ul>
              </div>
            </div>
          </Panel>
        </div>
      </div>
    </section>
  )
}
