import { Header } from "@/components/header"
import { ProofOfWorkSection } from "@/components/proof-of-work-section"
import { Footer } from "@/components/footer"
import { pageMetadata } from "@/lib/seo"
import { PageStructuredData } from "@/components/json-ld"

const description =
  "What proof of work is, why a society needs it, a SHA-256 and Bitcoin refresher, and how WojakCoin (WJK) keeps that tradition."

export const metadata = pageMetadata({
  path: "/proof-of-work",
  title: "Proof of Work",
  description,
  keywords: ["proof of work", "SHA-256", "Bitcoin", "PoW", "mining"],
})

export default function ProofOfWorkPage() {
  return (
    <main className="min-h-screen">
      <PageStructuredData path="/proof-of-work" title="Proof of Work" description={description} />
      <Header />
      <div className="pt-24 xl:pt-28">
        <ProofOfWorkSection />
      </div>
      <Footer />
    </main>
  )
}
