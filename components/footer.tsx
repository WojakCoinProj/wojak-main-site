import Link from "next/link"
import Image from "next/image"

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-display text-sm font-extrabold text-foreground">
      {children}
    </h3>
  )
}

function FooterLink({
  href,
  external,
  children,
}: {
  href: string
  external?: boolean
  children: React.ReactNode
}) {
  const cls =
    "group flex items-center gap-2 font-sans text-sm text-muted-foreground transition-colors hover:text-primary"
  const inner = (
    <>
      <span className="">
        {children}
      </span>
    </>
  )
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  )
}

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-12">

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <Image
                src="/wojak-logo.png"
                alt="WojakCoin"
                width={32}
                height={32}
                className="rounded-full ring-2 ring-primary/25"
              />
              <span className="font-display text-2xl font-extrabold leading-none">
                <span className="text-foreground">Wojak</span>
                <span className="text-primary">Coin</span>
              </span>
            </div>
            <p className="font-sans text-sm leading-relaxed text-muted-foreground">
              A peer-to-peer meme currency serving the internet community.
              Created 2017, revived 2025.
            </p>
            <p className="font-sans text-xs text-muted-foreground">
              official:{" "}
              <a
                href="https://wojakcoin2017.xyz"
                className="text-primary hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                wojakcoin2017.xyz
              </a>
              {" · "}
              <a
                href="https://wojakcoin.cash"
                className="text-primary hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                wojakcoin.cash
              </a>
            </p>
            <p className="font-sans text-xs text-muted-foreground">
              contact:{" "}
              <a
                href="mailto:wojakcoin2017@gmail.com"
                className="text-primary hover:underline"
              >
                wojakcoin2017@gmail.com
              </a>
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <FooterHeading>Resources</FooterHeading>
            <ul className="flex flex-col gap-2.5">
              <li>
                <FooterLink href="/whitepaper">Whitepaper</FooterLink>
              </li>
              <li>
                <FooterLink href="/proof-of-work">Proof of Work</FooterLink>
              </li>
              <li>
                <FooterLink
                  href="https://bitcointalk.org/index.php?topic=2089941"
                  external
                >
                  announcement_2017
                </FooterLink>
              </li>
              <li>
                <FooterLink
                  href="https://bitcointalk.org/index.php?topic=5567071.msg66117858#msg66117858"
                  external
                >
                  revival_2025
                </FooterLink>
              </li>
              <li>
                <FooterLink
                  href="https://miningpoolstats.stream/wojakcoin"
                  external
                >
                  pool_stats
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/pools">Mining guide</FooterLink>
              </li>
              <li>
                <FooterLink href="/ordinals">Ordinals</FooterLink>
              </li>
              <li>
                <FooterLink href="https://market.wojakcoin.cash" external>
                  ordinals_market
                </FooterLink>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <FooterHeading>Community</FooterHeading>
            <ul className="flex flex-col gap-2.5">
              <li>
                <FooterLink href="https://x.com/wojakcoin2017" external>
                  x_twitter
                </FooterLink>
              </li>
              <li>
                <FooterLink href="https://t.me/wojak_portal" external>
                  telegram
                </FooterLink>
              </li>
              <li>
                <FooterLink href="https://discord.gg/TKQFCwGDgU" external>
                  discord
                </FooterLink>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <FooterHeading>Developers</FooterHeading>
            <ul className="flex flex-col gap-2.5">
              <li>
                <FooterLink
                  href="https://github.com/WojakCoinProj/wojakcore"
                  external
                >
                  github
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/run-a-node">Run a node</FooterLink>
              </li>
              <li>
                <FooterLink href="/specs">Specs</FooterLink>
              </li>
              <li>
                <FooterLink href="/governance">Governance vote</FooterLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border/60 pt-8 text-center">
          <p className="font-sans text-sm text-muted-foreground">
            © 2017–2025 WojakCoin —
            built with{" "}
            <span className="text-destructive" aria-hidden>
              {"<3"}
            </span>{" "}
            by the wojak community{" "}
            <span className="text-accent" aria-hidden>
              ▲
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}
