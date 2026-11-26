"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Download, ExternalLink } from "lucide-react"
import { SectionHeading } from "@/components/ui/panel"

const WHITEPAPER_PDF = "/WojakCoin-WhitepaperV1.pdf"

const sections = [
  { number: 1, title: "Introduction" },
  { number: 2, title: "Transactions" },
  { number: 3, title: "Timestamp Server" },
  { number: 4, title: "Proof-of-Work" },
  { number: 5, title: "Difficulty Adjustment" },
  { number: 6, title: "Network" },
  { number: 7, title: "Incentive" },
  { number: 8, title: "Reclaiming Disk Space" },
  { number: 9, title: "Simplified Payment Verification" },
  { number: 10, title: "Combining and Splitting Value" },
  { number: 11, title: "Privacy" },
  { number: 12, title: "Calculations" },
  { number: 13, title: "Consensus Parameters" },
  { number: 14, title: "Conclusion" },
]

export function WhitepaperSection() {
  return (
    <section className="w-full pb-16">
      <div className="mx-auto px-4 max-w-7xl">
        <div className="max-w-3xl mx-auto mb-16">
          <SectionHeading kicker="Whitepaper" title="Whitepaper" className="mb-4" />
          <p className="text-center font-sans text-sm md:text-base text-muted-foreground leading-relaxed text-pretty">
            A peer-to-peer meme currency — the technical foundation of WojakCoin (WJK).
          </p>
        </div>

        <Card className="max-w-4xl mx-auto border border-primary/30 mb-8 transition-colors hover:border-primary/50">
          <CardHeader className="bg-secondary/50">
            <CardTitle className="text-2xl text-center flex items-center justify-center gap-3 font-sans">
              <FileText className="h-7 w-7 text-primary" />
              <span className="text-primary">WojakCoin Whitepaper V1</span>
            </CardTitle>
            <p className="text-center font-sans text-sm uppercase tracking-widest text-accent mt-2">
              A Peer-to-Peer Meme Currency
            </p>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            <p className="text-center max-w-2xl mx-auto font-sans text-sm md:text-base text-muted-foreground leading-relaxed">
              WojakCoin descends from the Bitcoin Core codebase and preserves its consensus model,
              transaction format, and scripting system. The whitepaper documents how WojakCoin tunes
              the economic and timing envelope — two-minute blocks, responsive per-block difficulty
              adjustment, and a community-scale issuance schedule — for a fast, fair-launch currency.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button size="lg" className="gap-2" asChild>
                <a href={WHITEPAPER_PDF} target="_blank" rel="noopener noreferrer">
                  <FileText className="h-5 w-5" />
                  Read Whitepaper
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="gap-2 bg-transparent" asChild>
                <a href={WHITEPAPER_PDF} download="WojakCoin-WhitepaperV1.pdf">
                  <Download className="h-5 w-5" />
                  Download PDF
                </a>
              </Button>
            </div>

            <div className="flex flex-wrap justify-center gap-2 pt-2">
              <Badge variant="secondary">Version 1</Badge>
              <Badge variant="secondary">MIT License</Badge>
              <Badge variant="secondary">7 pages</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="max-w-4xl mx-auto border border-border mb-8 transition-colors hover:border-primary/50">
          <CardHeader className="bg-secondary/50">
            <CardTitle className="text-xl text-center font-sans text-accent">$ cat abstract.txt</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <blockquote className="border-l-2 border-primary/40 pl-4 font-sans text-sm md:text-base text-muted-foreground italic leading-relaxed">
              A purely peer-to-peer version of meme currency would allow online payments to be sent
              directly from one party to another without passing through a financial institution. WojakCoin
              proposes a solution to the double-spending problem using the same peer-to-peer architecture
              pioneered by Bitcoin, hardened with parameters chosen for a fast-moving, community-driven
              currency — including a two-minute block interval and a responsive difficulty controller that
              re-evaluates the network hash rate at every block.
            </blockquote>
          </CardContent>
        </Card>

        <Card className="max-w-4xl mx-auto border border-border transition-colors hover:border-primary/50">
          <CardHeader className="bg-secondary/50">
            <CardTitle className="text-xl text-center font-sans text-accent">$ ls ./whitepaper</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <ol className="grid gap-2 sm:grid-cols-2">
              {sections.map((section) => (
                <li
                  key={section.number}
                  className="flex items-center gap-3 p-3 rounded-sm border border-border bg-card/40 text-sm font-sans transition-colors hover:border-primary/50 hover:bg-primary/5"
                >
                  <span className="font-sans text-primary font-semibold w-6 shrink-0">
                    {section.number}.
                  </span>
                  <span className="text-muted-foreground">{section.title}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
