"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, TrendingUp, Shield, Zap } from "lucide-react"
import { SectionHeading, Panel } from "@/components/ui/panel"

export function ExchangesSection() {
  const exchanges = [
    {
      name: "NonKYC",
      logo: "/exchanges/nonkyc.png",
      url: "https://nonkyc.io/market/WJK_USDT",
      pair: "WJK/USDT",
      description:
        "Primary exchange for WojakCoin — trade WJK/USDT on NonKYC.io with no KYC required.",
      features: ["WJK/USDT pair", "No KYC", "Primary listing", "nonkyc.io"],
      verified: true,
      primary: true,
    },
    {
      name: "AnonKYC",
      logo: "/exchanges/anonkyc.png",
      url: "https://anonkyc.com/trade/WJK_USDT",
      pair: "WJK/USDT",
      description:
        "Trade WJK/USDT on AnonKYC — buy and sell WojakCoin without KYC on anonkyc.com.",
      features: ["WJK/USDT pair", "No KYC", "Spot trading", "anonkyc.com"],
      verified: true,
    },
    {
      name: "QuTrade",
      logo: "/exchanges/qutrade.png",
      url: "https://qutrade.io/en/?market=wjk_usdt",
      pair: "WJK/USDT",
      description: "Trade WojakCoin on QuTrade — spot market with WJK/USDT on qutrade.io.",
      features: ["WJK/USDT pair", "Spot trading", "qutrade.io"],
      verified: true,
    },
    {
      name: "NestEx",
      logo: "/exchanges/nestex.png",
      url: "https://trade.nestex.one/spot/WJK",
      pair: "WJK/USDT",
      description: "Trade WojakCoin on NestEx — secure, reliable trading that benefits the WJK project. 0% exchange fees, LP rewards.",
      features: ["WJK/USDT pair", "0% exchange fees", "LP rewards", "Secure"],
      verified: true,
    },
    {
      name: "Rabid Rabbit Exchange",
      logo: "/exchanges/rabidrabbit.png",
      url: "https://rabid-rabbit.org/account/trade/WJK-USDT",
      pair: "WJK/USDT",
      description: "Trade WojakCoin on Rabid Rabbit Exchange with WJK-USDT trading pair",
      features: ["WJK-USDT pair", "User-friendly interface", "Fast execution"],
      verified: true,
    },
    {
      name: "GateVia",
      logo: "/exchanges/gatevia.png",
      url: "https://gatevia.io",
      pair: "WJK/LTC, WJK/DOGE",
      description: "Trade WojakCoin on GateVia (gatevia.io) with WJK/LTC and WJK/DOGE pairs",
      features: ["WJK/LTC pair", "WJK/DOGE pair", "gatevia.io"],
      verified: true,
    },
    {
      name: "Komodo",
      logo: "/exchanges/komodo.png",
      url: "https://app.komodoplatform.com/wallet/wjk",
      pair: "WJK",
      description: "Wallet and WJK support on Komodo Platform — store and manage your WojakCoin",
      features: ["WJK wallet", "Komodo Platform", "Web app"],
      verified: true,
    },
    {
      name: "GLEEC",
      logo: "/exchanges/gleec.png",
      url: "https://dex.gleec.com/wallet/wjk",
      pair: "WJK",
      description: "Wallet and WJK on GLEEC DEX — trade and manage WojakCoin",
      features: ["WJK wallet", "GLEEC DEX", "Web app"],
      verified: true,
    },
  ]

  return (
    <section className="w-full">
      <div className="mx-auto px-4 max-w-7xl">
        <SectionHeading
          kicker="Where to trade"
          title="Exchanges"
          className="mb-4"
        />
        <p className="mx-auto mb-16 max-w-3xl text-center font-sans text-sm text-muted-foreground text-pretty md:text-base">
          Trade WojakCoin (WJK) on these supported exchanges
        </p>

        {/* Exchange Listings */}
        <div className="max-w-4xl mx-auto space-y-6 mb-12">
          {exchanges.map((exchange, index) => (
            <Card
              key={index}
              className="rounded-sm border border-border bg-card/40 transition-colors hover:border-primary/50 hover:bg-primary/5"
            >
              <CardContent className="p-5 sm:p-6">
                <div className="mb-4 flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-sm bg-foreground/90 p-1.5 ring-1 ring-primary/20">
                      <img
                        src={exchange.logo || "/placeholder-logo.png"}
                        alt={`${exchange.name} logo`}
                        className="h-full w-full object-contain"
                        loading="lazy"
                      />
                    </div>
                    <h3 className="font-sans text-xl font-semibold">
                      {exchange.name}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    {"primary" in exchange && exchange.primary && (
                      <span className="rounded-sm border border-accent/40 bg-accent/15 px-2 py-1 font-sans text-xs font-semibold text-accent">
                        ▸ Primary
                      </span>
                    )}
                    {exchange.verified && (
                      <span className="rounded-sm border border-primary/40 bg-primary/15 px-2 py-1 font-sans text-xs text-primary">
                        ✓ Verified
                      </span>
                    )}
                  </div>
                </div>
                <p className="mb-4 font-sans text-sm leading-relaxed text-muted-foreground">
                  {exchange.description}
                </p>
                <div className="mb-4 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  <span className="font-sans font-semibold text-primary">{exchange.pair}</span>
                </div>
                <div className="mb-4 flex flex-wrap gap-2">
                  {exchange.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="rounded-sm border border-border bg-muted/40 px-2 py-1 font-sans text-xs text-muted-foreground"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                <Button className="w-full gap-2" asChild>
                  <a href={exchange.url} target="_blank" rel="noopener noreferrer">
                    Trade on {exchange.name}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Info Card */}
        <Panel
          title="Trade safely"
          headerRight="readme"
          className="mx-auto max-w-4xl"
          bodyClassName="space-y-3"
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 rounded-sm border border-primary/30 bg-primary/10 p-3 text-primary">
              <Shield className="h-6 w-6" />
            </div>
            <div>
              <h3 className="mb-2 font-sans text-xl font-bold">
                Trading Safety
              </h3>
              <p className="mb-3 font-sans text-sm leading-relaxed text-muted-foreground">
                Always verify you're on the official exchange website before trading. Be cautious of phishing sites
                and never share your private keys or wallet passwords with anyone.
              </p>
              <p className="font-sans text-sm leading-relaxed text-muted-foreground">
                WojakCoin is continuously being added to new exchanges. Check back regularly for updates on new listings.
              </p>
            </div>
          </div>
        </Panel>

        {/* Coming Soon */}
        <div className="mx-auto mt-6 max-w-4xl rounded-sm border border-accent/40 bg-accent/5 px-5 py-6 text-center transition-colors hover:border-accent/60">
          <div className="mb-2 flex items-center justify-center gap-2">
            <Zap className="h-5 w-5 text-accent" />
            <h3 className="font-sans text-lg font-semibold text-accent">
              More Exchanges Coming Soon
            </h3>
          </div>
          <p className="font-sans text-sm leading-relaxed text-muted-foreground">
            We're actively working to list WojakCoin on additional exchanges to increase liquidity and accessibility.
          </p>
        </div>
      </div>
    </section>
  )
}
