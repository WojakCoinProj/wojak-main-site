"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Download, Search } from "lucide-react"
import Image from "next/image"
import { ExplorerModal } from "./explorer-modal"
import { BuyNowModal } from "./buy-now-modal"

export function HeroSection() {
  const [explorerModalOpen, setExplorerModalOpen] = useState(false)
  const [buyNowModalOpen, setBuyNowModalOpen] = useState(false)

  return (
    <section className="relative overflow-hidden pt-10 pb-16 md:pt-14">
      {/* soft brand bloom behind the coin */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]"
      />

      <div className="container relative z-10 mx-auto max-w-5xl px-4">
        <div className="flex flex-col items-center gap-7 text-center">
          {/* kicker */}
          <div className="chip">
            <span className="inline-block h-2 w-2 rounded-full bg-primary" />
            <span>Created 2017 · Revived 2025</span>
          </div>

          {/* Wojak coin */}
          <div className="relative h-40 w-40 md:h-52 md:w-52">
            <div className="absolute inset-0 animate-pulse rounded-full bg-primary/25 blur-3xl" />
            <div className="relative rounded-full ring-4 ring-primary/20 shadow-[0_12px_40px_-8px_rgb(var(--brand)/0.5)]">
              <Image
                src="/wojak-logo.png"
                alt="WojakCoin (WJK) — Wojak coin and Wojakcoin 2017 official logo"
                width={256}
                height={256}
                className="rounded-full"
                priority
              />
            </div>
          </div>

          {/* Title */}
          <h1 className="font-display text-7xl leading-[0.82] tracking-wide md:text-8xl lg:text-9xl">
            <span className="text-foreground">Wojak</span>
            <span className="text-primary">Coin</span>
          </h1>

          <p className="max-w-2xl font-sans text-base text-muted-foreground text-pretty md:text-lg">
            {"A peer-to-peer meme currency serving the internet community — created 2017, revived 2025."}
          </p>

          {/* Actions */}
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Button size="lg" className="gap-2" onClick={() => setBuyNowModalOpen(true)}>
              {"Buy Now"}
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="gap-2" asChild>
              <Link href="/wallets">
                <Download className="h-5 w-5" />
                {"View wallets"}
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="gap-2" onClick={() => setExplorerModalOpen(true)}>
              <Search className="h-5 w-5" />
              {"Explorer"}
            </Button>
          </div>
        </div>
      </div>

      <ExplorerModal open={explorerModalOpen} onOpenChange={setExplorerModalOpen} />
      <BuyNowModal open={buyNowModalOpen} onOpenChange={setBuyNowModalOpen} />
    </section>
  )
}
