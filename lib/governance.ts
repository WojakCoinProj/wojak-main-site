import { createHash, randomBytes } from "node:crypto"
import { mkdir, readFile, rename, writeFile } from "node:fs/promises"
import path from "node:path"

export type VoteChoice = "yes" | "no"

export interface ProposalMeta {
  id: string
  ref: string
  title: string
  summary: string
  /** Anything other than "open" freezes voting and shows the recorded result. */
  status: "open" | "closed" | "passed" | "rejected"
  opensAt: string
  closesAt: string
  /** When the outcome was called. Set alongside a passed/rejected status. */
  decidedAt?: string
  /** What happens next now that it's decided — shown under the result. */
  outcomeNote?: string
}

/**
 * Proposals put to the community. Add new entries here; the store keys off `id`,
 * so ids must never be reused or renamed once a vote has opened.
 */
export const PROPOSALS: ProposalMeta[] = [
  {
    id: "wjkp-1-block-subsidy-split",
    ref: "WJKP-1",
    title: "Strengthening WojakCoin Liquidity & Long-Term Ecosystem Growth",
    summary:
      "Split the block subsidy: 90% to miners, 7-8% to an automated LP incentive pool, 2-3% to a transparent dev & operations vault.",
    status: "passed",
    opensAt: "2026-07-30T00:00:00.000Z",
    closesAt: "2026-08-30T00:00:00.000Z",
    decidedAt: "2026-08-03T00:00:00.000Z",
    outcomeNote:
      "The community voted to adopt the split. It ships in WojakCore 1.21.3.0 and activates at mainnet height 180,000 (90% miner / 8% LP pool / 2% dev vault). Until that height, the block reward remains 100 WJK entirely to miners — upgrade nodes and pools before 180,000.",
  },
]

export function getProposal(id: string): ProposalMeta | undefined {
  return PROPOSALS.find((p) => p.id === id)
}

export function isVotingOpen(proposal: ProposalMeta, now = Date.now()): boolean {
  if (proposal.status !== "open") return false
  return now >= Date.parse(proposal.opensAt) && now < Date.parse(proposal.closesAt)
}

/* ------------------------------------------------------------------ store -- */

interface StoredVote {
  choice: VoteChoice
  at: string
  ipHash: string
}

export interface StoredComment {
  id: string
  handle: string
  body: string
  at: string
}

interface Store {
  version: 1
  votes: Record<string, Record<string, StoredVote>>
  comments: Record<string, StoredComment[]>
}

const DATA_DIR = process.env.GOVERNANCE_DATA_DIR || path.join(process.cwd(), "data")
const DATA_FILE = path.join(DATA_DIR, "governance.json")

const EMPTY_STORE: Store = { version: 1, votes: {}, comments: {} }

/**
 * Serialises every read-modify-write against the JSON file. The site runs as a
 * single `next start` process, so an in-process promise chain is enough to keep
 * concurrent votes from clobbering each other.
 */
let queue: Promise<unknown> = Promise.resolve()

function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(fn, fn)
  queue = run.catch(() => {})
  return run
}

let cache: Store | null = null

async function load(): Promise<Store> {
  if (cache) return cache
  try {
    const raw = await readFile(DATA_FILE, "utf8")
    const parsed = JSON.parse(raw) as Partial<Store>
    cache = {
      version: 1,
      votes: parsed.votes ?? {},
      comments: parsed.comments ?? {},
    }
  } catch {
    // No file yet (first run) or unreadable — start from empty.
    cache = structuredClone(EMPTY_STORE)
  }
  return cache
}

async function persist(store: Store): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true })
  const tmp = `${DATA_FILE}.${process.pid}.tmp`
  await writeFile(tmp, JSON.stringify(store, null, 2), "utf8")
  await rename(tmp, DATA_FILE)
}

/* ---------------------------------------------------------------- identity -- */

/** Opaque per-browser id, minted on first contact and kept in an httpOnly cookie. */
export function newVoterId(): string {
  return randomBytes(24).toString("hex")
}

const SALT = process.env.GOVERNANCE_SALT || "wojakcoin-governance"

export function hashIp(ip: string): string {
  return createHash("sha256").update(`${SALT}:${ip}`).digest("hex").slice(0, 32)
}

/** Stable pseudonym so a commenter's replies read as one voice without naming them. */
export function handleFor(voterId: string): string {
  const digest = createHash("sha256").update(`${SALT}:handle:${voterId}`).digest("hex")
  return `anon-${digest.slice(0, 4)}`
}

/* ------------------------------------------------------------------- reads -- */

export interface Tally {
  yes: number
  no: number
  total: number
  yesPct: number
  noPct: number
}

export interface ProposalSnapshot extends ProposalMeta {
  open: boolean
  tally: Tally
  comments: StoredComment[]
  yourVote: VoteChoice | null
}

function tallyFor(store: Store, proposalId: string): Tally {
  const votes = Object.values(store.votes[proposalId] ?? {})
  const yes = votes.filter((v) => v.choice === "yes").length
  const no = votes.length - yes
  const total = votes.length
  return {
    yes,
    no,
    total,
    yesPct: total ? Math.round((yes / total) * 1000) / 10 : 0,
    noPct: total ? Math.round((no / total) * 1000) / 10 : 0,
  }
}

export async function getSnapshot(voterId: string | null): Promise<ProposalSnapshot[]> {
  const store = await withLock(load)
  return PROPOSALS.map((proposal) => ({
    ...proposal,
    open: isVotingOpen(proposal),
    tally: tallyFor(store, proposal.id),
    comments: [...(store.comments[proposal.id] ?? [])].reverse(),
    yourVote: voterId ? (store.votes[proposal.id]?.[voterId]?.choice ?? null) : null,
  }))
}

/* -------------------------------------------------------------- sanitising -- */

export const COMMENT_MAX_LENGTH = 1000

/*
 * Comments are rendered by React as a text node, which escapes markup on output.
 * These rules are the second layer: they stop hostile markup from ever reaching
 * the store, so anything that later reads governance.json (an export, a Discord
 * relay, a moderation view) inherits clean text rather than a live payload.
 */

/** C0/C1 control characters, minus \n and \t which we keep for formatting. */
const CONTROL_CHARS = new RegExp("[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]", "g")

/**
 * Bidi overrides, zero-width joiners and the BOM. These are invisible on screen
 * and are the standard tool for spoofing text ("Trojan Source"), so they go.
 */
const INVISIBLE_CHARS = new RegExp("[\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u2069\uFEFF]", "g")

/**
 * Anything shaped like an HTML tag, comment, CDATA or processing instruction.
 * Requires a letter, `/`, `!` or `?` after the `<`, so ordinary comparisons
 * ("7 < 8", "yes > no") survive while `<script>` and `<img onerror=…>` do not.
 */
const TAG_LIKE = /<\s*[/!?a-zA-Z][^>]*>?/g

export function sanitizeCommentBody(input: string): string {
  return input
    .normalize("NFC")
    .replace(CONTROL_CHARS, "")
    .replace(INVISIBLE_CHARS, "")
    .replace(TAG_LIKE, "")
    .replace(/[ \t]+$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, COMMENT_MAX_LENGTH)
}

/* ------------------------------------------------------------------ writes -- */

export type WriteResult =
  | { ok: true; snapshot: ProposalSnapshot }
  | { ok: false; error: string; status: number }

/** Distinct browser ids allowed to vote from one IP hash — loose enough for shared NAT. */
const MAX_VOTES_PER_IP = 5

const COMMENT_COOLDOWN_MS = 30_000
const MAX_COMMENTS_PER_VOTER = 10

async function snapshotOne(store: Store, proposal: ProposalMeta, voterId: string): Promise<ProposalSnapshot> {
  return {
    ...proposal,
    open: isVotingOpen(proposal),
    tally: tallyFor(store, proposal.id),
    comments: [...(store.comments[proposal.id] ?? [])].reverse(),
    yourVote: store.votes[proposal.id]?.[voterId]?.choice ?? null,
  }
}

export function castVote(opts: {
  proposalId: string
  voterId: string
  choice: VoteChoice
  ip: string
}): Promise<WriteResult> {
  return withLock(async () => {
    const proposal = getProposal(opts.proposalId)
    if (!proposal) return { ok: false, error: "Unknown proposal.", status: 404 }
    if (!isVotingOpen(proposal)) return { ok: false, error: "Voting is closed on this proposal.", status: 409 }

    const store = await load()
    const votes = (store.votes[proposal.id] ??= {})
    const ipHash = hashIp(opts.ip)
    const existing = votes[opts.voterId]

    if (!existing) {
      const fromThisIp = Object.values(votes).filter((v) => v.ipHash === ipHash).length
      if (fromThisIp >= MAX_VOTES_PER_IP) {
        return { ok: false, error: "Too many votes from this network already.", status: 429 }
      }
    }

    votes[opts.voterId] = { choice: opts.choice, at: new Date().toISOString(), ipHash }
    await persist(store)
    return { ok: true, snapshot: await snapshotOne(store, proposal, opts.voterId) }
  })
}

export function addComment(opts: {
  proposalId: string
  voterId: string
  body: string
}): Promise<WriteResult> {
  return withLock(async () => {
    const proposal = getProposal(opts.proposalId)
    if (!proposal) return { ok: false, error: "Unknown proposal.", status: 404 }
    if (!isVotingOpen(proposal)) return { ok: false, error: "This discussion is closed.", status: 409 }

    const body = sanitizeCommentBody(opts.body)
    if (body.length < 2) {
      return { ok: false, error: "Comment is empty (or was only markup).", status: 400 }
    }

    const store = await load()
    const list = (store.comments[proposal.id] ??= [])
    const handle = handleFor(opts.voterId)

    const mine = list.filter((c) => c.handle === handle)
    if (mine.length >= MAX_COMMENTS_PER_VOTER) {
      return { ok: false, error: "You've hit the comment limit on this proposal.", status: 429 }
    }
    const last = mine[mine.length - 1]
    if (last && Date.now() - Date.parse(last.at) < COMMENT_COOLDOWN_MS) {
      return { ok: false, error: "Slow down a moment before posting again.", status: 429 }
    }

    list.push({ id: randomBytes(8).toString("hex"), handle, body, at: new Date().toISOString() })
    await persist(store)
    return { ok: true, snapshot: await snapshotOne(store, proposal, opts.voterId) }
  })
}
