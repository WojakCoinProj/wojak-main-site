import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SectionHeading, Panel } from "@/components/ui/panel"
import { BarChart3, ExternalLink } from "lucide-react"

const CORE_RELEASE_URL = "https://github.com/WojakCoinProj/wojakcore/releases/tag/1.21.5.0"
const CORE_VERSION = "1.21.5.0"

const pools = [
  {
    name: "RT-Pool",
    url: "https://rt-pool.cc",
    description: "Preferred mining pool — reliable payouts and low fees",
    logo: "/pools/rt-pool.png",
    initials: "RT",
  },
  {
    name: "AU Merged Mine",
    url: "https://au-merged-mine.cminors-pool.com/site/mining",
    description: "Australian merged mining pool with multiple coins",
    logo: "/pools/au-merged.png",
    initials: "AU",
  },
  {
    name: "Mining Dutch",
    url: "https://www.mining-dutch.nl/pools/wojakcoin.php",
    description: "Multi-algo pool with a dedicated WojakCoin (WJK) pool",
    logo: "/pools/miningdutch.png",
    initials: "MD",
  },
  {
    name: "zpool",
    url: "https://www.zpool.ca/site/mining?algo=sha256",
    description: "Profit-switching multi-algo pool — mine WJK on SHA-256",
    logo: "/pools/zpool.png",
    initials: "Z",
  },
]

export function MiningPoolsSection() {
  return (
    <section className="w-full">
      <div className="mx-auto px-4 max-w-7xl">
        <SectionHeading
          kicker="Mining"
          title="Mining Pools"
          className="mb-4"
        />
        <p className="mx-auto mb-12 max-w-2xl text-center font-sans text-sm leading-relaxed text-muted-foreground md:text-base">
          Start mining WojakCoin with community pools. Join a pool to combine your mining power and earn rewards
          together.
        </p>

        <div className="mx-auto mb-10 max-w-3xl">
          <Panel title="Pool operators & miners — update before 273,600" headerRight={CORE_VERSION} emphasis bodyClassName="space-y-3">
            <p className="font-sans text-sm font-semibold leading-relaxed text-foreground">Mandatory update before block 273,600 (est. Fri, Jan 1, 2027)</p>
            <p className="font-sans text-sm leading-relaxed text-muted-foreground">
              Run <span className="font-semibold text-primary">WojakCore {CORE_VERSION}</span> (or later)
              on every mining node. This mandatory consensus update shortens the ASERT difficulty adjustment
              half-life from 3 hours to 45 minutes at{" "}
              <span className="font-semibold text-foreground">273,600</span>; older nodes will not stay on the
              main chain. ASERT, active since block 271,000, remains in effect. No Stratum changes are needed. Pools: use{" "}
              <span className="text-foreground">getblocktemplate</span> without{" "}
              <span className="text-foreground">-mineraddress</span>; build coinbase from{" "}
              <span className="text-foreground">coinbasevalue</span> + the{" "}
              <span className="text-foreground">foundation</span> payees array.
            </p>
            <a
              href={CORE_RELEASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-primary"
            >
              Get WojakCore {CORE_VERSION}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </Panel>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto mb-8">
          {pools.map((pool) => (
            <Card
              key={pool.name}
              className="rounded-sm border border-border bg-card/40 p-4 transition-colors hover:border-primary/50 hover:bg-primary/5"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-sm bg-foreground/90 p-1.5 ring-1 ring-primary/20">
                  <img
                    src={pool.logo || "/placeholder-logo.png"}
                    alt={`${pool.name} logo`}
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="mb-1 font-sans text-lg font-semibold text-primary">{pool.name}</h3>
                  <p className="mb-3 font-sans text-sm leading-relaxed text-muted-foreground">{pool.description}</p>
                  <Button asChild size="sm" className="w-full">
                    <a href={pool.url} target="_blank" rel="noopener noreferrer">
                      Join Pool
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="flex justify-center">
          <Button asChild variant="outline" size="lg" className="gap-2 bg-transparent">
            <a
              href="https://miningpoolstats.stream/wojakcoin"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <BarChart3 className="h-5 w-5" />
              View Pool Statistics
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
