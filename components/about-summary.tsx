import Link from "next/link"
import { ArrowRight, Cpu, Coins, ShieldCheck, Users } from "lucide-react"
import { SectionHeading, Panel } from "@/components/ui/panel"

const highlights = [
  { icon: Cpu, label: "SHA-256 PoW", sub: "~2-min blocks" },
  { icon: Coins, label: "44,210,526 WJK", sub: "fixed max supply" },
  { icon: ShieldCheck, label: "0% premine", sub: "fair launch" },
  { icon: Users, label: "Since 2017", sub: "community-run" },
]

export function AboutSummary() {
  return (
    <section className="w-full py-16" aria-labelledby="about-heading">
      <div className="mx-auto max-w-4xl px-4">
        <SectionHeading
          id="about-heading"
          kicker="About"
          title="What is WojakCoin (WJK)?"
          className="mb-8"
        />

        <Panel
          title="About WojakCoin"
          headerRight="readme"
          className="mb-10"
          bodyClassName="space-y-4"
        >
          <p className="font-sans text-sm leading-relaxed text-muted-foreground md:text-base">
            <strong className="font-semibold text-primary">WojakCoin (WJK)</strong> is a
            peer-to-peer Wojak cryptocurrency launched in{" "}
            <strong className="font-semibold text-foreground">2017</strong>. It&apos;s an
            open-source, community-run Proof-of-Work coin — inspired by the Wojak meme, but a
            real blockchain with its own full node (WojakCore), wallets, and mining ecosystem.
          </p>
          <p className="font-sans text-sm leading-relaxed text-muted-foreground md:text-base">
            WJK uses the <strong className="font-semibold text-foreground">SHA-256</strong>{" "}
            algorithm with ~2-minute blocks and a Bitcoin-style halving schedule that caps supply
            at about <strong className="font-semibold text-foreground">44.2 million coins</strong>.
            There was <strong className="font-semibold text-primary">0% premine</strong> — every
            WJK is fairly mined — and you can bridge native WJK to{" "}
            <strong className="font-semibold text-foreground">wWojakcoin</strong> on Base.
          </p>
        </Panel>

        <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {highlights.map((h, i) => {
            const Icon = h.icon
            return (
              <div
                key={i}
                className="group flex flex-col items-center gap-1 rounded-sm border border-border bg-card/40 px-4 py-4 text-center transition-colors hover:border-primary/50 hover:bg-primary/5"
              >
                <Icon className="mb-1 h-5 w-5 text-primary transition-[filter] group-hover:drop-shadow-[0_0_6px_rgb(var(--brand)/0.7)]" />
                <span className="font-sans text-sm font-semibold">{h.label}</span>
                <span className="font-sans text-xs text-muted-foreground">{h.sub}</span>
              </div>
            )
          })}
        </div>

        <div className="text-center">
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
          >
            Read the full story
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
