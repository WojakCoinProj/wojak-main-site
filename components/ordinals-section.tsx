"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { SectionHeading, Panel } from "@/components/ui/panel"
import {
  ArrowRight,
  Coins,
  ExternalLink,
  Feather,
  Fingerprint,
  Globe,
  Layers,
  Map,
  ShieldAlert,
} from "lucide-react"

const MARKET_URL = "https://market.wojakcoin.cash"

const marketAreas = [
  {
    name: "Collections",
    href: `${MARKET_URL}`,
    icon: Layers,
    description:
      "Curated inscription collections with floor prices, listings and volume. Anyone can submit a collection; it goes live once reviewed.",
  },
  {
    name: "WJK-20 tokens",
    href: `${MARKET_URL}/tokens`,
    icon: Coins,
    description:
      "Deploy, mint and trade WJK-20 — fungible tokens written as text inscriptions, with mint progress and holder counts tracked on chain.",
  },
  {
    name: "Wojakmaps",
    href: `${MARKET_URL}/maps`,
    icon: Map,
    description:
      "One claim per Wojakcoin block. The first inscription reading block.wojakmap owns it, and the picture is that block drawn from its own transactions.",
  },
  {
    name: "Domains",
    href: `${MARKET_URL}/domains`,
    icon: Globe,
    description:
      "A .wjk name is a text inscription and the first one to spell a name owns it. Search a name or browse what is for sale.",
  },
  {
    name: "Inscribe",
    href: `${MARKET_URL}/inscribe`,
    icon: Feather,
    description:
      "Write your own file to the chain — an image, some text, a piece of JSON — and attach it permanently to a single satoshi.",
  },
  {
    name: "Docs",
    href: `${MARKET_URL}/docs`,
    icon: Fingerprint,
    description:
      "How inscriptions work on Wojakcoin, how buying and selling settle, and the one rule that keeps your inscriptions safe.",
  },
]

export function OrdinalsSection() {
  return (
    <section className="w-full">
      <div className="mx-auto px-4 max-w-7xl">
        <SectionHeading kicker="Digital artifacts" title="Ordinals" className="mb-4" />
        <p className="mx-auto mb-16 max-w-3xl text-center font-sans text-sm leading-relaxed text-muted-foreground text-pretty md:text-base">
          Inscriptions live directly on the Wojakcoin chain — trade them on the Wojak Marketplace
        </p>

        {/* Marketplace CTA */}
        <Panel
          title="market.wojakcoin.cash"
          headerRight="marketplace"
          emphasis
          className="mx-auto mb-12 max-w-4xl"
          bodyClassName="space-y-4"
        >
          <h3 className="font-sans text-2xl font-bold text-primary">Wojak Marketplace</h3>
          <p className="font-sans text-sm leading-relaxed text-muted-foreground">
            The marketplace for Wojak Ordinal inscriptions. Browse collections, track floor prices, and buy or
            sell inscriptions with WJK.
          </p>
          <p className="font-sans text-sm leading-relaxed text-muted-foreground">
            Everything settles on chain. The site never takes custody of your coins or your inscriptions — it
            builds the transaction, your wallet signs it, and it is broadcast. There is no deposit step and
            nothing to withdraw. A 3% fee is paid by the buyer as part of the same transaction, and is shown
            before you confirm.
          </p>
          <div className="flex flex-wrap gap-2">
            {["Non-custodial", "On-chain settlement", "3% buyer fee", "WJK denominated"].map((tag) => (
              <span
                key={tag}
                className="rounded-sm border border-border bg-muted/40 px-2 py-1 font-sans text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
          <Button className="w-full gap-2 sm:w-auto" asChild>
            <a href={MARKET_URL} target="_blank" rel="noopener noreferrer">
              Open Wojak Marketplace
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </Panel>

        {/* Explainer */}
        <div className="mx-auto mb-12 max-w-4xl space-y-6">
          <Panel title="What is an ordinal?" headerRight="readme" bodyClassName="space-y-3">
            <p className="font-sans text-sm leading-relaxed text-muted-foreground">
              An <span className="font-semibold text-foreground">inscription</span> is a file — an image, a
              piece of text, some JSON — written directly into a Wojakcoin transaction and permanently attached
              to one specific satoshi. That satoshi then carries the file wherever it goes.
            </p>
            <p className="font-sans text-sm leading-relaxed text-muted-foreground">
              There is no token contract and no registry. Ownership is simply whoever controls the output
              holding that sat, so an inscription moves the same way coin does: you send the output, and the
              file goes with it.
            </p>
            <p className="font-sans text-sm leading-relaxed text-muted-foreground">
              Because the data is in the transaction itself, an inscription is as permanent as the chain. It
              does not point at a server or an IPFS hash — the artifact is the block data.
            </p>
          </Panel>

          <Panel title="Why it works on WJK" headerRight="notes" bodyClassName="space-y-3">
            <p className="font-sans text-sm leading-relaxed text-muted-foreground">
              Wojakcoin is a SHA-256 proof-of-work chain with cheap block space, which is what makes writing
              files on chain practical. The same ordinal numbering that tracks individual satoshis lets each
              inscription have a stable id and a verifiable first-writer claim — that is what settles who owns
              a <span className="font-semibold text-foreground">.wjk</span> name or a{" "}
              <span className="font-semibold text-foreground">wojakmap</span> block: first inscription wins, and
              anyone can check it against the chain.
            </p>
          </Panel>
        </div>

        {/* What's on the marketplace */}
        <h3 className="mb-6 text-center font-sans text-sm font-semibold uppercase tracking-widest text-accent">
          On the marketplace
        </h3>
        <div className="mx-auto mb-12 grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-3">
          {marketAreas.map((area) => {
            const Icon = area.icon
            return (
              <Card
                key={area.name}
                className="rounded-sm border border-border bg-card/40 transition-colors hover:border-primary/50 hover:bg-primary/5"
              >
                <CardContent className="p-5">
                  <div className="mb-2 flex items-center gap-2">
                    <Icon className="h-5 w-5 text-primary" />
                    <h4 className="font-sans text-lg font-semibold text-primary">{area.name}</h4>
                  </div>
                  <p className="mb-4 font-sans text-sm leading-relaxed text-muted-foreground">
                    {area.description}
                  </p>
                  <Button asChild variant="outline" size="sm" className="w-full gap-2 bg-transparent">
                    <a href={area.href} target="_blank" rel="noopener noreferrer">
                      Open
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Safety */}
        <Panel title="Handle inscriptions carefully" headerRight="warning" className="mx-auto max-w-4xl">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 rounded-sm border border-accent/30 bg-accent/10 p-3 text-accent">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <div className="space-y-3">
              <p className="font-sans text-sm leading-relaxed text-muted-foreground">
                An inscription lives on an ordinary output. A wallet that does not know about ordinals will
                happily spend that output as change and send your inscription to a miner or a stranger. Use an
                ordinals-aware wallet, and keep inscription outputs out of wallets you spend WJK from.
              </p>
              <p className="font-sans text-sm leading-relaxed text-muted-foreground">
                Only use the official marketplace at{" "}
                <a
                  href={MARKET_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary underline-offset-4 hover:underline"
                >
                  market.wojakcoin.cash
                </a>
                . Read the{" "}
                <a
                  href={`${MARKET_URL}/docs`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary underline-offset-4 hover:underline"
                >
                  docs
                </a>{" "}
                before your first trade, and never share a seed phrase or private key with any site.
              </p>
            </div>
          </div>
        </Panel>
      </div>
    </section>
  )
}
