"use client"

import { useCallback, useEffect, useState } from "react"
import {
  AlertTriangle,
  Check,
  Loader2,
  MessageSquare,
  ShieldCheck,
  ThumbsDown,
  ThumbsUp,
  Vote,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeading, Panel } from "@/components/ui/panel"

type VoteChoice = "yes" | "no"

interface Comment {
  id: string
  handle: string
  body: string
  at: string
}

interface Proposal {
  id: string
  ref: string
  title: string
  summary: string
  status: "open" | "closed" | "passed" | "rejected"
  decidedAt?: string
  outcomeNote?: string
  open: boolean
  opensAt: string
  closesAt: string
  tally: { yes: number; no: number; total: number; yesPct: number; noPct: number }
  comments: Comment[]
  yourVote: VoteChoice | null
}

/* ------------------------------------------------------------ proposal copy -- */

const SPLIT = [
  {
    glyph: "⛏",
    share: "90%",
    label: "Directly to miners",
    detail: "Miners remain the priority and keep the overwhelming majority of every block.",
    tone: "primary" as const,
  },
  {
    glyph: "💧",
    share: "7-8%",
    label: "Automated LP incentive pool",
    detail:
      "Hardcoded smart contract that rewards Uniswap WojakCoin LPs — no private wallet in the path.",
    tone: "accent" as const,
  },
  {
    glyph: "🛠",
    share: "2-3%",
    label: "Transparent dev & operations vault",
    detail: "Covers RPC infrastructure, bridge maintenance, and DEX integrations.",
    tone: "muted" as const,
  },
]

const CHALLENGES = [
  {
    label: "DEX liquidity deficit",
    body: "To get listed on larger tracking sites, draw in bigger traders, and stabilize price swings, we need deep liquidity on Uniswap.",
  },
  {
    label: "LP incentive problem",
    body: "There is no built-in reward mechanism for Liquidity Providers. Without incentives, LPs take all the risk (impermanent loss) with little reward.",
  },
  {
    label: "Voluntary dev team limits",
    body: "The core team builds this out of passion. We aren't whales or industrial miners, and funding nodes, bridges, listings, and integrations out of pocket isn't sustainable long-term.",
  },
]

const SAFEGUARDS = [
  {
    label: "No retrospective premine",
    body: "Zero coins were pre-mined prior to launch. Everyone started at ground zero.",
  },
  {
    label: "Code is law — no shadow wallets",
    body: "The LP portion does not go to a private team wallet. It flows into an immutable smart contract built to reward WojakCoin LP stakers.",
  },
  {
    label: "Miners benefit directly",
    body: "Deeper DEX liquidity means miners can sell block rewards with far lower slippage and higher price stability.",
  },
  {
    label: "Alignment",
    body: "The voluntary dev team can keep building without burning out or paying out-of-pocket for essential chain operations.",
  },
]

function ProposalBody() {
  return (
    <div className="space-y-8">
      <p className="font-sans text-sm leading-relaxed text-muted-foreground">
        An honest conversation about the future of the project, our liquidity, and how we build a
        sustainable engine for WojakCoin without losing our core identity. WojakCoin launched with a{" "}
        <span className="text-foreground">100% fair launch, no premine, miner-first</span> vision —
        and this proposal is written to keep it that way.
      </p>

      {/* The challenge */}
      <div>
        <h4 className="mb-3 flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-widest text-accent">
          <AlertTriangle className="h-4 w-4" />
          The challenge we face
        </h4>
        <ul className="space-y-3">
          {CHALLENGES.map((item) => (
            <li
              key={item.label}
              className="rounded-sm border border-border bg-background/40 px-4 py-3 transition-colors hover:border-accent/50"
            >
              <span className="font-sans text-sm font-semibold text-foreground">
                {item.label}
              </span>
              <p className="mt-1 font-sans text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-3 font-sans text-sm leading-relaxed text-muted-foreground">
          If miners sell into a thin Uniswap pool it causes high slippage and hurts everyone. We need
          deeper liquidity to absorb mining pressure and fuel growth.
        </p>
      </div>

      {/* The proposal */}
      <div>
        <h4 className="mb-3 flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-widest text-primary">
          <Vote className="h-4 w-4" />
          Proposed block subsidy split
        </h4>
        <p className="mb-4 font-sans text-sm leading-relaxed text-muted-foreground">
          Instead of a secret premine or walking back the fair-launch spirit, this is a transparent,
          code-enforced protocol adjustment:
        </p>
        <div className="space-y-3">
          {SPLIT.map((row) => (
            <div
              key={row.label}
              className={`flex flex-col gap-2 rounded-sm border bg-background/40 px-4 py-3 sm:flex-row sm:items-center sm:gap-5 ${
                row.tone === "primary"
                  ? "border-primary/40"
                  : row.tone === "accent"
                    ? "border-accent/40"
                    : "border-border"
              }`}
            >
              <div className="flex shrink-0 items-baseline gap-2 sm:w-32">
                <span aria-hidden className="text-lg leading-none">
                  {row.glyph}
                </span>
                <span
                  className={`font-display text-3xl font-extrabold leading-none ${
                    row.tone === "primary"
                      ? "text-primary"
                      : row.tone === "accent"
                        ? "text-accent"
                        : "text-muted-foreground"
                  }`}
                >
                  {row.share}
                </span>
              </div>
              <div className="min-w-0">
                <div className="font-sans text-sm font-semibold text-foreground">{row.label}</div>
                <p className="font-sans text-sm leading-relaxed text-muted-foreground">{row.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Safeguards */}
      <div>
        <h4 className="mb-3 flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-widest text-primary">
          <ShieldCheck className="h-4 w-4" />
          Why this preserves our fair-launch identity
        </h4>
        <dl className="grid gap-3 sm:grid-cols-2">
          {SAFEGUARDS.map((item) => (
            <div
              key={item.label}
              className="rounded-sm border border-border bg-background/40 px-4 py-3 transition-colors hover:border-primary/50"
            >
              <dt className="font-sans text-sm font-semibold text-primary">
                {item.label}
              </dt>
              <dd className="mt-1 font-sans text-sm leading-relaxed text-muted-foreground">{item.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}

const BODIES: Record<string, () => React.JSX.Element> = {
  "wjkp-1-block-subsidy-split": ProposalBody,
}

/* ------------------------------------------------------------------ helpers -- */

function formatWindow(closesAt: string, open: boolean): string {
  const closes = new Date(closesAt)
  const label = closes.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })
  if (!open) return `closed ${label}`
  const days = Math.ceil((closes.getTime() - Date.now()) / 86_400_000)
  if (days <= 0) return `closes today`
  return `closes ${label} · ${days} day${days === 1 ? "" : "s"} left`
}

function relativeTime(iso: string): string {
  const seconds = Math.round((Date.now() - Date.parse(iso)) / 1000)
  if (seconds < 60) return "just now"
  const minutes = Math.round(seconds / 60)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.round(hours / 24)}d ago`
}

/* --------------------------------------------------------------- components -- */

function TallyBar({ tally }: { tally: Proposal["tally"] }) {
  const hasVotes = tally.total > 0
  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between text-xs font-bold uppercase tracking-wide text-muted-foreground">
        <span>current tally</span>
        <span>
          {tally.total} vote{tally.total === 1 ? "" : "s"}
        </span>
      </div>

      <div
        className="flex h-8 w-full overflow-hidden rounded-sm border border-border bg-background/60"
        role="img"
        aria-label={
          hasVotes
            ? `Yes ${tally.yesPct}%, No ${tally.noPct}%, ${tally.total} votes total`
            : "No votes cast yet"
        }
      >
        {hasVotes ? (
          <>
            <div
              className="flex items-center justify-end bg-primary/25 px-2 transition-[width] duration-500"
              style={{ width: `${tally.yesPct}%` }}
            >
              {tally.yesPct >= 12 && (
                <span className="font-sans text-xs font-semibold text-primary">
                  {tally.yesPct}%
                </span>
              )}
            </div>
            <div
              className="flex items-center bg-destructive/25 px-2 transition-[width] duration-500"
              style={{ width: `${tally.noPct}%` }}
            >
              {tally.noPct >= 12 && (
                <span className="font-sans text-xs font-semibold text-destructive">{tally.noPct}%</span>
              )}
            </div>
          </>
        ) : (
          <div className="flex w-full items-center justify-center font-sans text-xs text-muted-foreground">
            awaiting first vote
          </div>
        )}
      </div>

      <div className="flex justify-between font-sans text-sm">
        <span className="text-primary">
          YES <span>{tally.yes}</span>
        </span>
        <span className="text-destructive">
          {tally.no} NO
        </span>
      </div>
    </div>
  )
}

function CommentThread({
  proposal,
  onPosted,
}: {
  proposal: Proposal
  onPosted: (next: Proposal) => void
}) {
  const [draft, setDraft] = useState("")
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!draft.trim() || pending) return
    setPending(true)
    setError(null)
    try {
      const response = await fetch("/api/governance/comments", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ proposalId: proposal.id, body: draft }),
      })
      const data = await response.json()
      if (!response.ok) {
        setError(data.error ?? "Could not post that.")
        return
      }
      onPosted(data.proposal)
      setDraft("")
    } catch {
      setError("Network error — try again.")
    } finally {
      setPending(false)
    }
  }

  return (
    <Panel
      title="Discussion"
      headerRight={`${proposal.comments.length} anon`}
      bodyClassName="space-y-4"
    >
      <p className="font-sans text-xs leading-relaxed text-muted-foreground">
        Comments are anonymous. You get a random handle derived from your session — no name, no
        email, no wallet. Be civil; keep it about the proposal.
      </p>

      {proposal.open ? (
        <form onSubmit={submit} className="space-y-2">
          <label htmlFor="gov-comment" className="sr-only">
            Add an anonymous comment
          </label>
          <textarea
            id="gov-comment"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={1000}
            rows={3}
            placeholder="Say your piece…"
            className="w-full resize-y rounded-sm border border-border bg-background/60 px-3 py-2 font-sans text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary/60 focus:outline-none focus:ring-1 focus:ring-primary/40"
          />
          <div className="flex items-center justify-between gap-3">
            <span className="font-sans text-xs text-muted-foreground">{draft.length}/1000</span>
            <Button type="submit" size="sm" className="gap-2" disabled={pending || !draft.trim()}>
              {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <MessageSquare className="h-4 w-4" />}
              Post anonymously
            </Button>
          </div>
          {error && <p className="font-sans text-xs text-destructive">{error}</p>}
        </form>
      ) : (
        <p className="font-sans text-xs text-muted-foreground">Discussion is closed on this proposal.</p>
      )}

      <div className="space-y-3 border-t border-border/60 pt-4">
        {proposal.comments.length === 0 ? (
          <p className="font-sans text-sm text-muted-foreground">
            no comments yet — be the first
          </p>
        ) : (
          proposal.comments.map((comment) => (
            <article
              key={comment.id}
              className="rounded-sm border border-border bg-background/40 px-3 py-2.5"
            >
              <header className="mb-1 flex items-baseline justify-between gap-3 font-sans text-xs">
                <span className="text-primary">{comment.handle}</span>
                <time dateTime={comment.at} className="shrink-0 text-muted-foreground">
                  {relativeTime(comment.at)}
                </time>
              </header>
              <p className="whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-foreground">
                {comment.body}
              </p>
            </article>
          ))
        )}
      </div>
    </Panel>
  )
}

function ProposalCard({
  proposal,
  onChange,
}: {
  proposal: Proposal
  onChange: (next: Proposal) => void
}) {
  const [pending, setPending] = useState<VoteChoice | null>(null)
  const [error, setError] = useState<string | null>(null)
  const Body = BODIES[proposal.id]

  const vote = async (choice: VoteChoice) => {
    if (pending) return
    setPending(choice)
    setError(null)
    try {
      const response = await fetch("/api/governance/vote", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ proposalId: proposal.id, choice }),
      })
      const data = await response.json()
      if (!response.ok) {
        setError(data.error ?? "Could not record that vote.")
        return
      }
      onChange(data.proposal)
    } catch {
      setError("Network error — try again.")
    } finally {
      setPending(null)
    }
  }

  return (
    <div className="space-y-6">
      <Panel
        title={`${proposal.ref} — full proposal`}
        headerRight={proposal.open ? "open" : "closed"}
        emphasis
        bodyClassName="space-y-6"
      >
        <header className="space-y-3 border-b border-border/60 pb-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="rounded-sm border border-primary/40 bg-primary/10 px-2 py-0.5 text-primary">
              {proposal.ref}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 ${
                proposal.status === "passed"
                  ? "bg-primary text-primary-foreground"
                  : proposal.status === "rejected"
                    ? "bg-destructive text-destructive-foreground"
                    : proposal.open
                      ? "bg-primary/10 text-primary"
                      : "bg-muted text-muted-foreground"
              }`}
            >
              {proposal.status === "passed"
                ? "PASSED"
                : proposal.status === "rejected"
                  ? "REJECTED"
                  : proposal.open
                    ? "voting open"
                    : "voting closed"}
            </span>
            <span className="text-muted-foreground">
              {proposal.decidedAt
                ? `decided ${new Date(proposal.decidedAt).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}`
                : formatWindow(proposal.closesAt, proposal.open)}
            </span>
          </div>
          <h3 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-foreground md:text-4xl">
            {proposal.title}
          </h3>
          <p className="font-sans text-sm leading-relaxed text-muted-foreground">{proposal.summary}</p>
        </header>

        {Body ? <Body /> : null}
      </Panel>

      {/* Ballot / result */}
      <Panel
        title={proposal.open ? "Cast your vote" : "Result"}
        headerRight={proposal.open ? "yes / no" : proposal.status}
        emphasis={!proposal.open}
        bodyClassName="space-y-5"
      >
        {proposal.status === "passed" || proposal.status === "rejected" ? (
          <div
            className={`rounded-lg px-4 py-4 ${
              proposal.status === "passed" ? "bg-primary/10" : "bg-destructive/10"
            }`}
          >
            <div className="flex items-center gap-2">
              {proposal.status === "passed" ? (
                <Check className="h-5 w-5 text-primary" />
              ) : (
                <X className="h-5 w-5 text-destructive" />
              )}
              <span
                className={`font-display text-2xl font-extrabold ${
                  proposal.status === "passed" ? "text-primary" : "text-destructive"
                }`}
              >
                {proposal.status === "passed" ? "Proposal passed" : "Proposal rejected"}
              </span>
            </div>
            <p className="mt-1 text-sm font-semibold text-foreground">
              {proposal.tally.yes} yes · {proposal.tally.no} no · {proposal.tally.yesPct}% in favour
              {" "}({proposal.tally.total} vote{proposal.tally.total === 1 ? "" : "s"})
            </p>
            {proposal.outcomeNote && (
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {proposal.outcomeNote}
              </p>
            )}
          </div>
        ) : null}

        {proposal.open ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <Button
              onClick={() => vote("yes")}
              disabled={pending !== null}
              aria-pressed={proposal.yourVote === "yes"}
              className={`h-14 gap-2 font-sans text-base font-semibold ${
                proposal.yourVote === "yes"
                  ? "bg-primary text-primary-foreground"
                  : "bg-primary/15 text-primary hover:bg-primary/25 border border-primary/40"
              }`}
            >
              {pending === "yes" ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <ThumbsUp className="h-5 w-5" />
              )}
              YES — adopt the split
              {proposal.yourVote === "yes" && <Check className="h-4 w-4" />}
            </Button>
            <Button
              onClick={() => vote("no")}
              disabled={pending !== null}
              aria-pressed={proposal.yourVote === "no"}
              className={`h-14 gap-2 font-sans text-base font-semibold ${
                proposal.yourVote === "no"
                  ? "bg-destructive text-destructive-foreground"
                  : "border border-destructive/40 bg-destructive/10 text-destructive hover:bg-destructive/20"
              }`}
            >
              {pending === "no" ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <ThumbsDown className="h-5 w-5" />
              )}
              NO — keep 100% to miners
              {proposal.yourVote === "no" && <X className="h-4 w-4" />}
            </Button>
          </div>
        ) : (
          <p className="font-sans text-sm text-muted-foreground">
            Voting has closed on this proposal. The final tally is below.
          </p>
        )}

        {error && <p className="font-sans text-sm text-destructive">{error}</p>}

        {proposal.yourVote && proposal.open && (
          <p className="font-sans text-xs text-muted-foreground">
            <span className="text-primary">✓</span> Your vote is recorded as{" "}
            <span className="text-foreground uppercase">{proposal.yourVote}</span>. You can change it
            any time before voting closes.
          </p>
        )}

        <TallyBar tally={proposal.tally} />
      </Panel>

      <CommentThread proposal={proposal} onPosted={onChange} />
    </div>
  )
}

export function GovernanceSection() {
  const [proposals, setProposals] = useState<Proposal[] | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetch("/api/governance", { cache: "no-store" })
      .then((response) => response.json())
      .then((data) => {
        if (!cancelled) setProposals(data.proposals ?? [])
      })
      .catch(() => {
        if (!cancelled) setFailed(true)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const update = useCallback((next: Proposal) => {
    setProposals((current) =>
      (current ?? []).map((proposal) => (proposal.id === next.id ? next : proposal)),
    )
  }, [])

  return (
    <section className="w-full">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          kicker="Governance"
          title="Consensus Votes"
          className="mx-auto mb-4 max-w-3xl"
        />
        <p className="mx-auto mb-6 max-w-3xl text-center font-sans text-sm leading-relaxed text-muted-foreground text-pretty md:text-base">
          Proposed changes to WojakCoin consensus and economics get put to the community here. Read
          the proposal, vote yes or no, and leave an anonymous comment.
        </p>

        <div className="mx-auto mb-12 max-w-4xl rounded-sm border border-accent/40 bg-accent/5 px-4 py-3">
          <p className="font-sans text-xs leading-relaxed text-muted-foreground">
            <span className="font-semibold text-accent">⚠ Non-binding straw poll.</span> This is a
            browser-based sentiment vote, not on-chain signalling — one vote per browser session, so
            it can be gamed by anyone determined to do so. Real consensus changes still require miner
            hashrate signalling and node operators choosing to run the release.
          </p>
        </div>

        <div className="mx-auto max-w-4xl space-y-12">
          {failed && (
            <Panel title="Governance" headerRight="error">
              <p className="font-sans text-sm text-destructive">
                Could not load proposals. Refresh the page to retry.
              </p>
            </Panel>
          )}

          {!failed && proposals === null && (
            <Panel title="Governance" headerRight="loading">
              <p className="flex items-center gap-2 font-sans text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
                fetching proposals…
              </p>
            </Panel>
          )}

          {proposals?.length === 0 && (
            <Panel title="Governance" headerRight="empty">
              <p className="font-sans text-sm text-muted-foreground">
                No open proposals right now. Check back soon.
              </p>
            </Panel>
          )}

          {proposals?.map((proposal) => (
            <ProposalCard key={proposal.id} proposal={proposal} onChange={update} />
          ))}
        </div>
      </div>
    </section>
  )
}
