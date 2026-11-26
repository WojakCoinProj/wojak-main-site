import { Card, CardContent } from "@/components/ui/card"
import { Users, Rocket, Shield, Zap, History, Sparkles } from "lucide-react"
import { SectionHeading, Panel } from "@/components/ui/panel"

export function AboutSection() {
  const features = [
    {
      icon: History,
      title: "Revived & Relaunched",
      description: "Originally launched in August 2017, WojakCoin has been completely relaunched in 2025 with a fair launch and modern standards.",
    },
    {
      icon: Shield,
      title: "Fair Launch",
      description: "Zero premine (the original had 5% premine) - truly fair distribution for the community.",
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Built by the community, for the community. Join thousands of wojak enthusiasts worldwide.",
    },
    {
      icon: Rocket,
      title: "Noob Friendly",
      description: "Easy-to-use and accessible for newcomers to the cryptocurrency revolution.",
    },
    {
      icon: Shield,
      title: "Enhanced Security",
      description: "Advanced DGW-style difficulty adjustment with multiple security protections.",
    },
    {
      icon: Zap,
      title: "Fast Transactions",
      description: "2-minute block times for quick confirmations and efficient transfers.",
    },
  ]

  return (
    <section className="w-full">
      <div className="mx-auto px-4 max-w-7xl">
        <div className="max-w-3xl mx-auto mb-16">
          <SectionHeading
            kicker="About"
            title="What is WojakCoin?"
            className="mb-4"
          />
          <p className="text-center font-sans text-base md:text-lg text-muted-foreground leading-relaxed text-pretty">
            WojakCoin is a peer-to-peer meme currency that serves the internet community and all those who identify with wojak.
          </p>
        </div>

        {/* Revival Story */}
        <Panel
          title="The revival story"
          headerRight="readme"
          emphasis
          className="max-w-4xl mx-auto mb-8"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-sm border border-primary/30 bg-primary/10 text-primary flex-shrink-0">
              <Sparkles className="h-8 w-8" />
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-2xl font-bold text-foreground">The Revival Story</h3>
              <p className="font-sans text-sm md:text-base text-muted-foreground leading-relaxed">
                WojakCoin was originally launched on <strong className="text-foreground">August 14, 2017</strong> with a vision to bring cryptocurrency
                awareness through a noob-friendly way to send wojaks across social media platforms. The original project
                featured tipping extensions, marketplace ideas, and social media integration concepts that were ahead of their time.
              </p>
              <p className="font-sans text-sm md:text-base text-muted-foreground leading-relaxed">
                In <strong className="text-foreground">2025</strong>, we've completely relaunched WojakCoin with a clean slate - a true fair launch with
                <strong className="text-primary"> zero premine</strong> (the original had a 5% premine), modern security standards, and advanced difficulty
                adjustment. We're fulfilling the original roadmap with modern utilities and builds.
              </p>
              <p className="font-sans text-sm md:text-base text-muted-foreground leading-relaxed">
                This is more than a revival - it's a complete reimagining of what WojakCoin can be, built on the foundation
                of the original vision while embracing today's blockchain technology.
              </p>
            </div>
          </div>
        </Panel>

        {/* Key Improvements */}
        <Panel
          title="Changelog"
          headerRight="diff"
          className="max-w-4xl mx-auto mb-8"
        >
          <h3 className="text-2xl font-bold text-center text-foreground mb-6">What's New in the Relaunch?</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 rounded-sm border border-border bg-muted/50">
              <h4 className="flex items-center gap-2 font-sans font-semibold mb-2">
                <span className="text-destructive">-</span> Original (2017)
              </h4>
              <ul className="font-sans text-sm text-muted-foreground space-y-1">
                <li><span className="text-accent">▸</span> 5% premine</li>
                <li><span className="text-accent">▸</span> Basic difficulty adjustment</li>
                <li><span className="text-accent">▸</span> Limited exchange listings</li>
                <li><span className="text-accent">▸</span> Roadmap items not fully realized</li>
              </ul>
            </div>
            <div className="p-4 rounded-sm border border-primary/40 bg-primary/10">
              <h4 className="flex items-center gap-2 font-sans font-semibold mb-2">
                <span className="text-primary">+</span> Relaunch (2025)
              </h4>
              <ul className="font-sans text-sm space-y-1 text-muted-foreground">
                <li><span className="text-primary">▸</span> <strong className="text-primary">0% premine</strong> - True fair launch</li>
                <li><span className="text-primary">▸</span> <strong className="text-foreground">DGW-style difficulty adjustment</strong> - Enhanced security</li>
                <li><span className="text-primary">▸</span> <strong className="text-foreground">Multiple exchange listings</strong> - Growing liquidity</li>
                <li><span className="text-primary">▸</span> <strong className="text-foreground">Modern roadmap</strong> - Ordinals, web wallet, extensions</li>
              </ul>
            </div>
          </div>
        </Panel>

        {/* Features Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto justify-center">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:border-primary/50 transition-colors">
              <CardContent className="pt-6 flex flex-col gap-4 items-center text-center">
                <div className="p-3 rounded-sm border border-primary/30 bg-primary/10 text-primary transition-[filter] group-hover:drop-shadow-[0_0_6px_rgb(var(--brand)/0.7)]">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="font-sans text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Mission Statement */}
        <Panel
          title="Our mission"
          headerRight="cat"
          emphasis
          className="max-w-4xl mx-auto mt-12"
          bodyClassName="text-center"
        >
          <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
          <p className="font-sans text-base md:text-lg text-muted-foreground leading-relaxed mb-2">
            We aim to bring awareness to cryptocurrency through a noob-friendly way to send wojaks on various
            social media sites and bring new people into the cryptocurrency revolution.
          </p>
          <p className="font-sans text-muted-foreground leading-relaxed">
            Join us in building the future of meme currency - where community, technology, and good vibes come together.
          </p>
        </Panel>
      </div>
    </section>
  )
}
