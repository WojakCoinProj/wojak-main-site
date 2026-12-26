import { Button } from "@/components/ui/button"
import { ExternalLink, Download, Settings, Play, RefreshCw, Server, Terminal } from "lucide-react"
import { SectionHeading, Panel } from "@/components/ui/panel"

const RELEASES_URL = "https://github.com/WojakCoinProj/wojakcore/releases/latest"
const RELEASE_TAG_URL = "https://github.com/WojakCoinProj/wojakcore/releases/tag/1.21.4.0"
const SOURCE_URL = "https://github.com/WojakCoinProj/wojakcore"
const CORE_VERSION = "1.21.4.0"

const params = [
  { label: "Algorithm", value: "SHA-256 (PoW)" },
  { label: "P2P port", value: "20759" },
  { label: "RPC port", value: "20760" },
  { label: "Block time", value: "~2 minutes" },
  { label: "Data directory", value: "~/.wojakcoin" },
  { label: "Config file", value: "~/.wojakcoin/wojakcoin.conf" },
]

const steps = [
  {
    icon: Download,
    title: "1. Download WojakCore",
    body: `Grab the latest WojakCore release (${CORE_VERSION}) for your OS — Linux (x86_64 or ARM64) or Windows. Each archive contains the node daemon (wojakcoind), the CLI (wojakcoin-cli), and the desktop wallet (wojakcoin-qt).`,
    link: { label: "WojakCore releases on GitHub", url: RELEASES_URL },
  },
  {
    icon: Settings,
    title: "2. Create a config file",
    body: "Make the data directory and a wojakcoin.conf with RPC enabled (see the example below). Choose a strong rpcpassword. txindex=1 is optional but lets the node serve full transaction lookups.",
  },
  {
    icon: Play,
    title: "3. Start the node",
    body: "Run the daemon headless with wojakcoind -daemon, or just launch the wojakcoin-qt desktop app — it runs a full node and a wallet together. On first run the node connects to peers and begins downloading the chain.",
  },
  {
    icon: RefreshCw,
    title: "4. Let it sync",
    body: "The node downloads and verifies the full WojakCoin blockchain (a one-time process). Track progress with wojakcoin-cli getblockchaininfo (watch \"blocks\" approach \"headers\") and wojakcoin-cli getpeerinfo to confirm connections.",
  },
]

export function RunANodeSection() {
  return (
    <section className="w-full">
      <div className="mx-auto px-4 max-w-7xl">
        <SectionHeading
          kicker="Run a node"
          title="Run a WojakCoin Node"
          className="mx-auto mb-4 max-w-3xl"
        />
        <p className="mx-auto mb-16 max-w-3xl text-center font-sans text-sm leading-relaxed text-muted-foreground text-pretty md:text-base">
          Running a full WojakCore node validates the WojakCoin blockchain yourself, strengthens
          the network, and lets you use your own wallet and RPC without trusting a third party.
        </p>

        <div className="max-w-4xl mx-auto space-y-6 mb-12">
          <Panel title="Miners & node operators — update required" headerRight={CORE_VERSION} emphasis bodyClassName="space-y-3">
            <p className="font-sans text-sm leading-relaxed text-muted-foreground">
              Upgrade to <span className="font-semibold text-primary">WojakCore {CORE_VERSION}</span>{" "}
              before mainnet height <span className="font-semibold text-foreground">271,000</span>{" "}
              (estimated Monday, Dec 28, 2026) to stay on the main chain. This is a mandatory consensus
              update for mining pools, exchanges, explorers, Electrum servers, and node operators.
            </p>
            <ul className="list-disc space-y-1 pl-5 font-sans text-sm leading-relaxed text-muted-foreground">
              <li>
                <span className="text-foreground">271,000</span> — ASERT difficulty adjustment (DAA V3) activates, with a 3-hour half-life for steadier ~2-minute blocks
              </li>
              <li>
                <span className="text-foreground">20-block</span> maximum reorg protection, enforced after initial sync
              </li>
              <li>
                <span className="text-foreground">New checkpoints</span> at 100,000, 180,000, 210,000, 250,000, and 268,000, with updated minimum chainwork
              </li>
              <li>
                <span className="text-foreground">Clock adjustment</span> tightened from 70 minutes to 5 minutes
              </li>
            </ul>
            <a
              href={RELEASE_TAG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-primary"
            >
              Download WojakCore {CORE_VERSION}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </Panel>

          {/* Steps */}
          <Panel title="Getting started" headerRight="steps" bodyClassName="p-0 sm:p-0">
            <ol className="space-y-6 p-4 sm:p-5">
              {steps.map((step, index) => {
                const Icon = step.icon
                return (
                  <li key={index} className="flex gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-sm border border-primary/30 bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="mb-1 font-sans font-semibold text-primary">
                        {step.title}
                      </h4>
                      <p className="font-sans text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                      {step.link && (
                        <a
                          href={step.link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 font-sans text-sm font-medium text-primary"
                        >
                          {step.link.label}
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </li>
                )
              })}
            </ol>
          </Panel>

          {/* Example config */}
          <Panel title="wojakcoin.conf" headerRight="config" bodyClassName="space-y-3">
            <p className="font-sans text-sm leading-relaxed text-muted-foreground">
              Place this in <span className="font-sans text-foreground">~/.wojakcoin/wojakcoin.conf</span> (create
              the folder if it doesn&apos;t exist):
            </p>
            <pre className="overflow-x-auto rounded-sm border border-border bg-background/50 p-4 font-mono text-sm leading-relaxed text-foreground">
              <code>{`server=1
daemon=1
txindex=1
rpcuser=wojak
rpcpassword=CHANGE_ME_to_a_long_random_value
rpcport=20760
# P2P listening port (default)
# port=20759`}</code>
            </pre>
          </Panel>

          {/* Useful commands */}
          <Panel title="Useful commands" headerRight="shell" emphasis bodyClassName="space-y-2">
            <p className="font-sans text-sm">
              <span className="text-foreground">wojakcoind -daemon</span>
              <span className="ml-2 text-muted-foreground"># start the node (headless)</span>
            </p>
            <p className="font-sans text-sm">
              <span className="text-foreground">wojakcoin-cli getblockchaininfo</span>
              <span className="ml-2 text-muted-foreground"># check sync progress and chain state</span>
            </p>
            <p className="font-sans text-sm">
              <span className="text-foreground">wojakcoin-cli getpeerinfo</span>
              <span className="ml-2 text-muted-foreground"># see connected peers</span>
            </p>
            <p className="font-sans text-sm">
              <span className="text-foreground">wojakcoin-cli getnewaddress</span>
              <span className="ml-2 text-muted-foreground"># create / check a wallet address</span>
            </p>
            <p className="font-sans text-sm">
              <span className="text-foreground">wojakcoin-cli getbalance</span>
            </p>
            <p className="font-sans text-sm">
              <span className="text-foreground">wojakcoin-cli stop</span>
              <span className="ml-2 text-muted-foreground"># stop the node cleanly</span>
            </p>
          </Panel>

          {/* Network parameters */}
          <Panel title="Network parameters" headerRight="params" bodyClassName="space-y-4">
            <dl className="grid gap-4 sm:grid-cols-2">
              {params.map((p, index) => (
                <div
                  key={index}
                  className="flex flex-col rounded-sm border border-border bg-background/50 px-4 py-3 transition-colors hover:border-primary/50"
                >
                  <dt className="text-xs font-bold text-muted-foreground">{p.label}</dt>
                  <dd className="break-all font-mono text-sm font-semibold text-primary">{p.value}</dd>
                </div>
              ))}
            </dl>
            <p className="font-sans text-xs leading-relaxed text-muted-foreground">
              To allow inbound connections, forward TCP port <span className="text-foreground">20759</span>{" "}
              to your machine. Keep your <span className="text-foreground">rpcuser</span>/
              <span className="text-foreground">rpcpassword</span> private and never expose the RPC port to
              the public internet.
            </p>
          </Panel>

          {/* CTAs */}
          <div className="grid gap-4 sm:grid-cols-2">
            <Button className="w-full gap-2" asChild>
              <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer">
                <Download className="h-4 w-4" />
                Download WojakCore
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
            <Button variant="outline" className="w-full gap-2" asChild>
              <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">
                Source &amp; build docs
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
