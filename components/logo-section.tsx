"use client"

import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import Image from "next/image"
import { SectionHeading, Panel } from "@/components/ui/panel"

export function LogoSection() {
  const handleDownload = () => {
    const link = document.createElement("a")
    link.href = "/wojak-logo.png"
    link.download = "wojakcoin-logo.png"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <section className="w-full">
      <div className="mx-auto px-4 max-w-7xl">
        <div className="max-w-3xl mx-auto mb-16">
          <SectionHeading
            kicker="Brand"
            title={"Official Logo"}
            className="mb-4"
          />
          <p className="text-center font-sans text-base md:text-lg text-muted-foreground leading-relaxed text-pretty">
            {
              "The official WojakCoin logo represents our community and shared values. Feel free to use it to spread the wojak revolution!"
            }
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Panel
            title="Brand assets"
            headerRight="asset"
            emphasis
            bodyClassName="flex flex-col items-center gap-6 py-8"
          >
            <div className="relative w-64 h-64 rounded-full overflow-hidden ring-2 ring-primary/50 shadow-[0_0_44px_-4px_rgb(var(--brand)/0.65)]">
              <Image src="/wojak-logo.png" alt="WojakCoin Official Logo" fill className="object-cover" priority />
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="gap-2" onClick={handleDownload}>
                <Download className="h-5 w-5" />
                {"Download PNG"}
              </Button>
            </div>
            <p className="font-sans text-sm text-muted-foreground text-center leading-relaxed">
              {" "}
              {"Free to use for community projects, promotional materials, and wojak-related content"}
            </p>
          </Panel>
        </div>
      </div>
    </section>
  )
}
