import { Header } from "@/components/header"
import { OrdinalsSection } from "@/components/ordinals-section"
import { Footer } from "@/components/footer"
import { pageMetadata } from "@/lib/seo"
import { PageStructuredData } from "@/components/json-ld"

const DESCRIPTION =
  "Wojakcoin (WJK) ordinals: what an inscription is, how it lives on chain, and where to trade one. Browse collections, WJK-20 tokens, wojakmaps and .wjk domains on market.wojakcoin.cash."

export const metadata = pageMetadata({
  path: "/ordinals",
  title: "Ordinals",
  description: DESCRIPTION,
})

export default function OrdinalsPage() {
  return (
    <main className="min-h-screen">
      <PageStructuredData path={"/ordinals"} title={"Ordinals"} description={DESCRIPTION} />
      <Header />
      <div className="pt-24 xl:pt-28">
        <OrdinalsSection />
      </div>
      <Footer />
    </main>
  )
}
