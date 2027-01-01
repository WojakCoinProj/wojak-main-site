"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { SectionHeading } from "@/components/ui/panel"

export function SpecsSection() {
  const specs = [
    { label: "Core Version", value: "1.21.5.0", badge: true },
    { label: "Algorithm", value: "SHA-256", badge: true },
    { label: "Type", value: "PoW (Proof of Work)" },
    { label: "Difficulty Adjustment", value: "ASERT from Block 271,000; 45-minute half-life from Block 273,600", badge: true },
    { label: "RPC Port", value: "20760" },
    { label: "P2P Port", value: "20759" },
    { label: "Block Reward", value: "100 coins" },
    { label: "Block Halving", value: "210,000 blocks" },
    { label: "Total Coin Supply", value: "44,210,526 coins", badge: true },
    { label: "Premine", value: "0% (Fair Launch)", badge: true },
    { label: "Coinbase Maturity", value: "20 blocks" },
    { label: "Target Spacing", value: "2 minutes", badge: true },
    { label: "Target Timespan", value: "6 minutes" },
    { label: "Transaction Confirmations", value: "6 blocks" },
  ]

  // Generate halving reward data
  const halvingData = []
  const halvingInterval = 210000
  const maxHalvings = 10 // Show first 10 halvings
  
  for (let i = 0; i <= maxHalvings; i++) {
    const blockHeight = i * halvingInterval
    const reward = 100 / Math.pow(2, i)
    halvingData.push({
      block: blockHeight.toLocaleString(),
      height: blockHeight,
      reward: reward.toFixed(2),
      rewardValue: reward,
    })
  }

  return (
    <section className="w-full">
      <div className="mx-auto px-4 max-w-7xl">
        <div className="max-w-3xl mx-auto mb-16">
          <SectionHeading kicker="Under the hood" title="Technical Specifications" className="mb-4" />
          <p className="text-center font-sans text-sm md:text-base text-muted-foreground leading-relaxed text-pretty">
            {"Built with modern security standards and proven blockchain technology optimized for the meme economy."}
          </p>
        </div>
        <Card className="max-w-4xl mx-auto border border-border mb-8 transition-colors hover:border-primary/50">
          <CardHeader className="bg-secondary/50">
            <CardTitle className="text-2xl text-center font-sans text-accent">$ wojakcoin --specs</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid gap-3 md:grid-cols-2">
              {specs.map((spec, index) => (
                <div
                  key={index}
                  className="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 p-4 rounded-sm border border-border bg-card/40 transition-colors hover:border-primary/50 hover:bg-primary/5"
                >
                  <span className="flex min-w-0 items-center gap-2 font-sans text-sm font-medium text-muted-foreground">
                    <span className="text-accent">▸</span>
                    {spec.label}
                  </span>
                  <span className="ml-auto min-w-0 max-w-full font-sans text-sm text-primary text-right">
                    {spec.badge ? (
                      <Badge variant="secondary" className="max-w-full whitespace-normal text-right font-sans">
                        {spec.value}
                      </Badge>
                    ) : (
                      spec.value
                    )}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-center font-sans text-sm leading-relaxed text-muted-foreground text-pretty">
              <span className="font-semibold text-foreground">Mandatory update before block 273,600 (est. Fri, Jan 1, 2027)</span>
              {" — "}
              <a
                href="https://github.com/WojakCoinProj/wojakcore/releases/tag/1.21.5.0"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary underline underline-offset-2"
              >
                Download WojakCore 1.21.5.0
              </a>
            </p>
          </CardContent>
        </Card>
        
        {/* Halving Reward Chart */}
        <Card className="max-w-4xl mx-auto border border-border transition-colors hover:border-primary/50">
          <CardHeader className="bg-secondary/50">
            <CardTitle className="text-2xl text-center font-sans text-accent">$ plot halving.schedule</CardTitle>
            <p className="text-sm text-muted-foreground text-center mt-2 font-sans">
              Block reward halves every 210,000 blocks
            </p>
          </CardHeader>
          <CardContent className="pt-6">
            <ResponsiveContainer width="100%" height={400}>
              <LineChart
                data={halvingData}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis
                  dataKey="block"
                  label={{ value: "Block Height", position: "insideBottom", offset: -5 }}
                  tick={{ fill: "var(--muted-foreground)" }}
                  stroke="var(--border)"
                />
                <YAxis
                  label={{ value: "Reward (coins)", angle: -90, position: "insideLeft" }}
                  tick={{ fill: "var(--muted-foreground)" }}
                  stroke="var(--border)"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--popover)",
                    border: "1px solid var(--border)",
                    color: "var(--foreground)",
                    fontFamily: "var(--font-mono)"
                  }}
                  formatter={(value: number) => [`${value} coins`, "Block Reward"]}
                  labelFormatter={(label) => `Block ${label}`}
                  labelStyle={{ color: "var(--foreground)" }}
                />
                <Legend wrapperStyle={{ color: "var(--muted-foreground)" }} />
                <Line
                  type="stepAfter"
                  dataKey="rewardValue"
                  stroke="var(--primary)"
                  strokeWidth={3}
                  dot={{ fill: "var(--primary)", r: 5 }}
                  activeDot={{ r: 7 }}
                  name="Block Reward"
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-2 text-xs">
              {halvingData.slice(0, 5).map((data, index) => (
                <div
                  key={index}
                  className="p-2 rounded-sm border border-border bg-card/40 text-center font-sans transition-colors hover:border-primary/50 hover:bg-primary/5"
                >
                  <div className="font-semibold text-muted-foreground">Block {data.block}</div>
                  <div className="text-primary">{data.reward} coins</div>
                </div>
              ))}
            </div>
            
            {/* Reward Structure Explanation */}
            <div className="mt-8 p-6 rounded-sm bg-muted/30 border border-border transition-colors hover:border-primary/50">
              <h4 className="flex items-center gap-2 text-lg font-bold mb-3 font-sans text-primary">
                <span className="text-accent">#</span> Why This Reward Structure?
              </h4>
              <div className="space-y-3 font-sans text-sm text-muted-foreground leading-relaxed">
                <p>
                  <strong className="text-primary">100 Coin Initial Reward:</strong> WojakCoin starts with a 100 coin block reward,
                  double Bitcoin's initial 50 coins. This higher initial reward ensures adequate coin distribution during the early
                  mining phase and provides sufficient incentive for miners to secure the network from launch.
                </p>
                <p>
                  <strong className="text-primary">210,000 Block Halving Interval:</strong> Following Bitcoin's proven model,
                  WojakCoin halves its block reward every 210,000 blocks. With 2-minute block times, this occurs approximately every
                  8 months (compared to Bitcoin's ~4 years). This creates a predictable, deflationary supply schedule that balances
                  early distribution with long-term scarcity.
                </p>
                <p>
                  <strong className="text-primary">Exponential Decay:</strong> The reward structure uses exponential decay (halving),
                  ensuring that the majority of coins are mined in the early years while maintaining mining incentives far into the future.
                  This model has proven effective for creating sustainable, decentralized networks.
                </p>
                <p>
                  <strong className="text-primary">Total Supply Cap:</strong> The halving mechanism ensures a finite total supply of
                  approximately 44.2 million coins, creating predictable scarcity and long-term value preservation for the WojakCoin ecosystem.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
