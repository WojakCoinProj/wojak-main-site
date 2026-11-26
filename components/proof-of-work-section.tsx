import Link from "next/link"
import { SectionHeading, Panel } from "@/components/ui/panel"

const lore = [
  {
    year: "1992",
    title: "Make abuse expensive",
    body: "Cynthia Dwork and Moni Naor wrote about pricing via processing: if sending junk costs real computation, spam stops being free. The idea is older than Bitcoin.",
  },
  {
    year: "1997",
    title: "Hashcash",
    body: "Adam Back turned that idea into a stamp for email. You burn a little CPU to prove you bothered. Satoshi later cited Hashcash in the Bitcoin whitepaper.",
  },
  {
    year: "2001",
    title: "SHA-256",
    body: "NIST published SHA-256 in FIPS 180-2. Any message in, a 256-bit fingerprint out. Easy to check, impractical to forge, and a one-bit change scrambles the whole result.",
  },
  {
    year: "2008",
    title: "A peer-to-peer cash system",
    body: "On October 31, Satoshi Nakamoto posted the Bitcoin whitepaper. Section 4 is proof-of-work: chain blocks by hashing them, and let the longest chain of work be the history.",
  },
  {
    year: "2009",
    title: "The genesis block",
    body: "January 3. The first Bitcoin block carries a newspaper line: “The Times 03/Jan/2009 Chancellor on brink of second bailout for banks.” The ledger starts as a comment on trust.",
  },
  {
    year: "2017",
    title: "Wojak joins the same family",
    body: "August 14, WojakCoin is announced. A meme on the surface, SHA-256 proof-of-work underneath — the same class of work Bitcoin uses, aimed at a faster, smaller chain.",
  },
]

export function ProofOfWorkSection() {
  return (
    <section className="w-full pb-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto mb-12 max-w-3xl">
          <SectionHeading kicker="Consensus" title="Proof of Work" className="mb-4" />
          <p className="text-pretty text-center font-sans text-base leading-relaxed text-muted-foreground md:text-lg">
            Proof of work is how strangers agree on one history without a bank in the middle.
            WojakCoin uses it. Bitcoin uses it. The joke is the front door. The work is the lock.
          </p>
        </div>

        <div className="mx-auto flex max-w-4xl flex-col gap-8">
          <Panel title="What it is" headerRight="primer" emphasis>
            <div className="space-y-4 font-sans text-sm leading-relaxed text-muted-foreground md:text-base">
              <p>
                A block is a page of transactions plus a link to the page before it. Before the
                network accepts that page, someone has to find a number — a nonce — that makes the
                block&apos;s hash land under a target. That search is the work.
              </p>
              <p>
                Hashing is cheap to check and painful to guess. Miners try trillions of nonces.
                Almost all of them fail. The first one that fits broadcasts the block, and every
                node can confirm the answer in a split second. There is no committee to persuade
                and no login to grant.
              </p>
              <p>
                Difficulty moves with the crowd. More machines show up, the target gets harder, and
                blocks still arrive on schedule. Bitcoin aims for about ten minutes. WojakCoin aims
                for about two, and retargets with a DGW-style adjustment so a sudden rush of hash
                power cannot sprint the chain.
              </p>
              <p>
                Rewriting history means redoing the work, block after block, faster than everyone
                still extending the honest chain. That cost is public. You do not have to trust a
                miner&apos;s word. You check the hashes yourself.
              </p>
            </div>
          </Panel>

          <Panel title="Why society needs it" headerRight="why">
            <div className="space-y-4 font-sans text-sm leading-relaxed text-muted-foreground md:text-base">
              <p>
                Digital files copy for free. A coin that copies for free is not a coin. For most of
                the internet&apos;s life, the fix was an institution: a bank, a payment company, a
                platform that keeps the only real ledger and tells you your balance.
              </p>
              <p>
                Institutions work until the people running them change the rules. Accounts freeze.
                Payments get reversed. A bailout socializes the loss. A terms-of-service update
                decides who is allowed to transact. None of that requires a cartoon villain. It
                only requires a ledger that one office can edit.
              </p>
              <p>
                Proof of work is a different bargain. The right to add a page is earned by burning
                real energy in public, and the right to reject a fake page belongs to anyone
                running the software. No board seats. No permission slip. A warehouse of machines
                and a single node follow the same rules.
              </p>
              <p>
                Society needs that option wherever money, speech, or records should survive a
                change of management. Not every ledger needs it. A group chat does not. A currency
                that strangers must be able to settle — without asking anyone&apos;s leave — does.
              </p>
            </div>
          </Panel>

          <Panel title="SHA-256 and Bitcoin, quickly" headerRight="refresh">
            <div className="space-y-4 font-sans text-sm leading-relaxed text-muted-foreground md:text-base">
              <p>
                <strong className="font-semibold text-foreground">SHA-256</strong> is a hash
                function standardized in 2001. Feed it anything — a sentence, a block header, this
                whole website — and it returns 256 bits. The same input always gives the same
                output. You cannot run it backwards in any practical sense. Change one character
                and the fingerprint is unrecognizable.
              </p>
              <p>
                Bitcoin uses it twice on the block header: SHA-256 of SHA-256. Miners are not
                solving a riddle with a clever answer. They are rolling the nonce, and in practice
                an extra nonce in the coinbase transaction, until that double hash is numerically
                smaller than the current target. The winner collects the block reward and the fees.
                Everyone else starts on the next block.
              </p>
              <p>
                The schedule is the other half of the design. A new block about every ten minutes.
                The subsidy halves every 210,000 blocks. The cap is 21 million bitcoin. Issuance is
                math, not a meeting.
              </p>
              <p>
                WojakCoin inherits that shape and retunes it.{" "}
                <strong className="font-semibold text-foreground">SHA-256 proof-of-work</strong>, a
                two-minute target, a 100 WJK block reward that halves every 210,000 blocks, and a
                cap near <strong className="font-semibold text-foreground">44.2 million</strong>.
                Same family of work. Smaller, faster chain.{" "}
                <strong className="font-semibold text-primary">0% premine</strong> on the 2025
                revival — coins enter through mining, not a founder allocation.
              </p>
            </div>
          </Panel>

          <Panel title="A little lore" headerRight="timeline">
            <ol className="space-y-4">
              {lore.map((item) => (
                <li key={item.year} className="flex gap-4">
                  <div className="w-14 shrink-0 pt-0.5 font-display text-lg font-extrabold leading-none text-primary">
                    {item.year}
                  </div>
                  <div>
                    <h3 className="font-sans text-sm font-semibold text-foreground md:text-base">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-sans text-sm leading-relaxed text-muted-foreground">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Panel>

          <Panel title="Closing" headerRight="end" emphasis>
            <div className="space-y-4 font-sans text-sm leading-relaxed text-muted-foreground md:text-base">
              <p>
                The chain does not care who you are. It cares whether the work was done.
              </p>
              <p>
                WojakCoin keeps that bargain: SHA-256, two-minute blocks, no premine, and no desk
                to call if you want the rules bent. The meme gets you in the door. Proof of work is
                the building. It is older than this coin, older than the face on the logo, and
                still the most honest way a crowd of strangers has found to share one ledger.
              </p>
              <p>
                If you can hash, you can mine. If you can read a block, you can check us. That is
                the whole idea.
              </p>
              <p className="text-sm">
                <Link href="/whitepaper" className="font-semibold text-primary hover:underline">
                  Whitepaper
                </Link>
                {" · "}
                <Link href="/specs" className="font-semibold text-primary hover:underline">
                  Specs
                </Link>
                {" · "}
                <Link href="/pools" className="font-semibold text-primary hover:underline">
                  Mining pools
                </Link>
                {" · "}
                <Link href="/run-a-node" className="font-semibold text-primary hover:underline">
                  Run a node
                </Link>
              </p>
            </div>
          </Panel>
        </div>
      </div>
    </section>
  )
}
