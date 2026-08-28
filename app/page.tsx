import { Navbar } from '@/components/site/navbar'
import { Hero } from '@/components/site/hero'
import { StatsStrip } from '@/components/site/stats-strip'
import { StorySection } from '@/components/site/story-section'
import { ProductsSection } from '@/components/site/products-section'
import { WhySection } from '@/components/site/why-section'
import { EmployerSection } from '@/components/site/employer-section'
import { ValueSlotSection } from '@/components/site/value-slot-section'
import { OfficeSection } from '@/components/site/office-section'
import { ContactSection } from '@/components/site/contact-section'
import { PageLinks } from '@/components/site/page-links'
import { Footer } from '@/components/site/footer'

export default function Page() {
  return (
    <main>
      <Navbar />
      <Hero />
      <StatsStrip />
      <StorySection />
      <ProductsSection />
      <WhySection />
      <EmployerSection />
      <ValueSlotSection />
      <OfficeSection />
      <ContactSection />
      <PageLinks />
      <Footer />
    </main>
  )
}
