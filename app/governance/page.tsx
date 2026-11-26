import { Header } from "@/components/header"
import { GovernanceSection } from "@/components/governance-section"
import { Footer } from "@/components/footer"
import { pageMetadata } from "@/lib/seo"
import { PageStructuredData } from "@/components/json-ld"

const TITLE = "Governance & consensus votes"
const DESCRIPTION =
  "Vote yes or no on proposed WojakCoin (WJK) consensus and economic changes, and leave an anonymous comment. Community sentiment votes on block subsidy, liquidity, and protocol proposals."

// The CSP nonce from middleware.ts is minted per request, so this route cannot
// be served from a prerendered shell.
export const dynamic = "force-dynamic"

export const metadata = pageMetadata({
  path: "/governance",
  title: TITLE,
  description: DESCRIPTION,
})

export default function GovernancePage() {
  return (
    <main className="min-h-screen">
      <PageStructuredData path={"/governance"} title={TITLE} description={DESCRIPTION} />
      <Header />
      <div className="pt-24 xl:pt-28">
        <GovernanceSection />
      </div>
      <Footer />
    </main>
  )
}
