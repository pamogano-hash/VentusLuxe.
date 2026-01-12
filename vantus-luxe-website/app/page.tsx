import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { CandleShowcase } from "@/components/candle-showcase"
import { FragranceCatalog } from "@/components/fragrance-catalog"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <CandleShowcase />
      <AboutSection />
      <FragranceCatalog />
      <Footer />
    </main>
  )
}
