import { Navbar } from '@/components/site/navbar'
import { Hero } from '@/components/site/hero'
import { StatsStrip } from '@/components/site/stats-strip'
import { StorySection } from '@/components/site/story-section'
import { ProductsSection } from '@/components/site/products-section'
import { WhySection } from '@/components/site/why-section'
import { EmployerSection } from '@/components/site/employer-section'
import { OfficeSection } from '@/components/site/office-section'
import { ContactSection } from '@/components/site/contact-section'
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
      <OfficeSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
