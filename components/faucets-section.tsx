"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Droplet, Shield } from "lucide-react"
import Link from "next/link"
import { SectionHeading } from "@/components/ui/panel"

export function FaucetsSection() {
  const faucets = [
    {
      name: "NestEx Faucet",
      href: "https://t.co/D7Rhmb4FWn",
      description:
        "Use the official NestEx faucet to earn WojakCoin faucets rewards and test the platform.",
      badge: "Recommended",
      icon: Droplet,
    },
    {
      name: "Discord Faucet",
      href: "https://discord.gg/nfvH3sFhpk",
      description:
        "Get WojakCoin faucet rewards and updates via our Discord faucet community. Join and follow the faucet instructions.",
      badge: "Community",
      icon: Droplet,
    },
  ]

  return (
    <section className="w-full">
      <div className="mx-auto px-4 max-w-7xl">
        <SectionHeading
          kicker="Free WJK"
          title="Faucets"
          className="mx-auto mb-4 max-w-3xl"
        />
        <p className="mx-auto mb-16 max-w-3xl text-center font-sans text-sm leading-relaxed text-muted-foreground text-pretty md:text-base">
          Earn WojakCoin rewards from trusted faucet services
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          {faucets.map((f) => {
            const Icon = f.icon
            return (
              <Card
                key={f.name}
                className="rounded-sm border border-border bg-card/40 transition-colors hover:border-primary/50 hover:bg-primary/5"
              >
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-5 w-5 text-primary" />
                        <h3 className="font-sans text-2xl font-bold text-primary">{f.name}</h3>
                      </div>
                      <div className="font-sans text-sm leading-relaxed text-muted-foreground">{f.description}</div>
                    </div>
                    <div className="shrink-0 rounded-sm border border-accent/30 bg-accent/10 px-2 py-1 font-sans text-xs text-accent">
                      {f.badge}
                    </div>
                  </div>

                  <div className="mt-6">
                    <Button asChild variant="outline" className="w-full gap-2">
                      <a
                        href={f.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Open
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
                <Shield className="h-6 w-6" />
              </div>
              <div>
                <h3 className="mb-2 font-sans text-xl font-bold text-primary">
                  <span className="text-accent">$ </span>Safety Reminder
                </h3>
                <p className="font-sans text-sm leading-relaxed text-muted-foreground">
                  Only use official faucet links and verify pages before connecting wallets or sending funds.
                  If you see suspicious requests, do not proceed.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
