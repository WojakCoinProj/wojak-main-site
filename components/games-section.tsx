"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Gamepad2, Spade, Crown } from "lucide-react"
import { SectionHeading } from "@/components/ui/panel"

const games = [
  {
    name: "WojakCoin Blackjack",
    href: "https://wjkbj.wojakcoin.cash",
    description:
      "Provably-fair on-chain blackjack for WojakCoin (WJK). Connect the Wojak Wallet and play.",
    badge: "On-chain",
    icon: Spade,
  },
  {
    name: "Wojak Chess",
    href: "https://chess.wojakcoin.cash",
    description:
      "Multiplayer chess with real WojakCoin (WJK) buy-ins via the Wojak Wallet extension.",
    badge: "Multiplayer",
    icon: Crown,
  },
]

export function GamesSection() {
  return (
    <section className="w-full pb-16">
      <div className="mx-auto px-4 max-w-7xl">
        <SectionHeading
          kicker="Play"
          title="Games"
          className="mx-auto mb-4 max-w-3xl"
        />
        <p className="mx-auto mb-16 max-w-3xl text-center font-sans text-sm leading-relaxed text-muted-foreground text-pretty md:text-base">
          Play WojakCoin-powered games with the Wojak Wallet
        </p>

        <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
          {games.map((game) => {
            const Icon = game.icon
            return (
              <Card
                key={game.href}
                className="rounded-sm border border-border bg-card/40 transition-colors hover:border-primary/50 hover:bg-primary/5"
              >
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-5 w-5 text-primary" />
                        <h3 className="font-sans text-2xl font-bold text-primary">{game.name}</h3>
                      </div>
                      <div className="font-sans text-sm leading-relaxed text-muted-foreground">{game.description}</div>
                    </div>
                    <div className="shrink-0 rounded-sm border border-accent/30 bg-accent/10 px-2 py-1 font-sans text-xs text-accent">
                      {game.badge}
                    </div>
                  </div>

                  <div className="mt-6">
                    <Button asChild variant="outline" className="w-full gap-2">
                      <a href={game.href} target="_blank" rel="noopener noreferrer">
                        Play Now
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <Card className="mx-auto mt-10 max-w-4xl rounded-sm border border-primary/30 bg-card/40">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 rounded-sm border border-primary/30 bg-primary/10 p-3 text-primary">
                <Gamepad2 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="mb-2 font-sans text-xl font-bold text-primary">
                  <span className="text-accent">$ </span>Wojak Wallet Required
                </h3>
                <p className="font-sans text-sm leading-relaxed text-muted-foreground">
                  These games use the Wojak Wallet extension for on-chain play and WJK buy-ins.
                  Install the wallet from the{" "}
                  <Link href="/wallets" className="text-primary hover:underline">
                    Wallets
                  </Link>{" "}
                  page before you start.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
