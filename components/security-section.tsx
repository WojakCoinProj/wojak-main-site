import { CheckCircle2 } from "lucide-react"
import { SectionHeading, Panel } from "@/components/ui/panel"

export function SecuritySection() {
  const securityFeatures = [
    "Fair Launch - 0% Premine",
    "Time Warp Attack Prevention",
    "Hash Rate Manipulation Resistance",
    "Money Supply Overflow Protection",
    "Centralized Alert System Removed",
    "Advanced Difficulty Adjustment (DGW-style)",
    "Enhanced Timestamp Validation",
    "Money Supply Validation",
  ]

  return (
    <section className="w-full">
      <div className="mx-auto px-4 max-w-7xl">
        <div className="max-w-3xl mx-auto mb-16">
          <SectionHeading
            kicker="Security"
            title={"Security First"}
            className="mb-4"
          />
          <p className="text-center font-sans text-base md:text-lg text-muted-foreground leading-relaxed text-pretty">
            {
              "WojakCoin has been completely modernized with enhanced security features and a clean relaunch. No backward compatibility with the old chain means a fresh start with modern standards. The original 2017 chain had a 5% premine, but the 2025 revival features a completely fair launch with 0% premine."
            }
          </p>
        </div>

        <Panel
          title="Hardening checklist"
          headerRight="passed"
          emphasis
          className="max-w-4xl mx-auto"
        >
          <div className="grid gap-4 md:grid-cols-2">
            {securityFeatures.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 rounded-sm border border-border bg-muted/50 transition-colors hover:border-primary/50 hover:bg-primary/5"
              >
                <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                <span className="font-sans font-medium text-foreground">
                  <span className="text-primary">[ok]</span> {feature}
                </span>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </section>
  )
}
