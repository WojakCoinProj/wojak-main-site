"use client"

import { useState } from "react"
import { AboutSection } from "./about-section"
import { SpecsSection } from "./specs-section"
import { SecuritySection } from "./security-section"
import { LogoSection } from "./logo-section"
import { MiningPoolsSection } from "./mining-pools-section"
import { OrdinalsSection } from "./ordinals-section"
import { CommunitySection } from "./community-section"
import { DevDonationsSection } from "./dev-donations-section"
import { GovernanceSection } from "./governance-section"

const tabs = [
  { id: "about", label: "About", component: AboutSection },
  { id: "specs", label: "Specs", component: SpecsSection },
  { id: "governance", label: "Vote", component: GovernanceSection },
  { id: "security", label: "Security", component: SecuritySection },
  { id: "logo", label: "Logo", component: LogoSection },
  { id: "pools", label: "Mining Pools", component: MiningPoolsSection },
  { id: "ordinals", label: "Ordinals", component: OrdinalsSection },
  { id: "community", label: "Community", component: CommunitySection },
  { id: "donations", label: "Dev Donations", component: DevDonationsSection },
]

export function TabbedSections() {
  const [activeTab, setActiveTab] = useState("about")

  const ActiveComponent = tabs.find((tab) => tab.id === activeTab)?.component || AboutSection

  return (
    <section className="container px-4 py-12 mx-auto max-w-7xl">
      {/* Tab Navigation */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`inline-flex items-center gap-2 rounded-sm border px-5 py-2.5 font-sans text-sm font-semibold uppercase tracking-wide transition-colors ${
              activeTab === tab.id
                ? "border-primary/60 bg-primary/10 text-primary"
                : "border-border bg-card/40 text-muted-foreground hover:border-primary/50 hover:bg-primary/5 hover:text-foreground"
            }`}
          >
            <span className={activeTab === tab.id ? "text-primary" : "text-accent"}>▸</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="animate-in fade-in duration-300 flex items-center justify-center">
        <ActiveComponent />
      </div>
    </section>
  )
}
