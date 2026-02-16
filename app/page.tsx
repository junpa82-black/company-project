import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { BrandSection } from "@/components/brand-section"
import { CollectionSection } from "@/components/collection-section"
import { ValuesSection } from "@/components/values-section"
import { TeamSection } from "@/components/team-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <BrandSection />
        <CollectionSection />
        <ValuesSection />
        <TeamSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
