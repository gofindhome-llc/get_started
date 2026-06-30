import type { Metadata } from 'next'
import {
  Palmtree,
  Home,
  ClipboardList,
  HardHat,
  Briefcase,
  ShieldAlert,
  Phone,
  Globe,
  MapPin,
  Award,
} from 'lucide-react'
import { Navbar } from '@/components/site/navbar'
import { PageHero } from '@/components/site/page-hero'
import { FeatureGrid, type FeatureItem } from '@/components/site/feature-grid'
import { ConsultationSection } from '@/components/site/consultation-section'
import { PageLinks } from '@/components/site/page-links'
import { PageFooter } from '@/components/site/page-footer'

export const metadata: Metadata = {
  title: 'Real Estate | GoFindWealth — California & Louisiana Homes & Investments',
  description:
    'Buy, sell & invest across California and Louisiana real estate. Luxury homes, investment properties, project planning, development consulting, portfolio management & risk analysis from top-producing agents.',
}

const services: FeatureItem[] = [
  {
    icon: Palmtree,
    name: 'California Real Estate',
    desc: 'Luxury homes for sale, beachfront condos, and investment properties across Orange County, San Diego, and Southern California. Buy, sell, and invest with a top-producing California real estate agent and local market expert.',
    tag: 'CA Homes & Investments',
    cta: 'Search California listings',
  },
  {
    icon: Home,
    name: 'Louisiana Real Estate',
    desc: 'New Orleans homes for sale, historic French Quarter properties, and Gulf Coast investment real estate. Trusted buyer and seller representation across Greater New Orleans and South Louisiana.',
    tag: 'New Orleans & Gulf Coast',
    cta: 'Explore Louisiana homes',
  },
  {
    icon: ClipboardList,
    name: 'Project Planning',
    desc: 'Real estate feasibility studies, zoning and entitlement analysis, site selection, and pro forma modeling. Strategic planning that turns raw land and underused assets into profitable residential and commercial projects.',
    tag: 'Feasibility & Entitlements',
    cta: 'Plan your project',
  },
  {
    icon: HardHat,
    name: 'Development Consulting',
    desc: 'Ground-up development, value-add repositioning, and construction oversight from concept to completion. Maximize ROI with expert guidance on budgeting, contractor selection, and project delivery.',
    tag: 'Concept to Completion',
    cta: 'Get development guidance',
  },
  {
    icon: Briefcase,
    name: 'Portfolio Management',
    desc: 'Acquisition strategy, asset and property management, and disposition planning for rental portfolios, multifamily, and commercial holdings. Build and protect long-term real estate wealth.',
    tag: 'Acquire · Manage · Grow',
    cta: 'Optimize your portfolio',
  },
  {
    icon: ShieldAlert,
    name: 'Risk Analysis',
    desc: 'Market analysis, due diligence, cap-rate and cash-flow modeling, and investment risk assessment. Make confident, data-driven decisions and safeguard every real estate investment you make.',
    tag: 'Due Diligence & Modeling',
    cta: 'Assess your risk',
  },
]

const infoRows = [
  { icon: Phone, title: 'Direct', lines: ['(504) 615-2333'] },
  {
    icon: Globe,
    title: 'Websites',
    lines: ['ocrealestate.ca', 'johnanthonyrealty.com'],
  },
  {
    icon: MapPin,
    title: 'Offices',
    lines: ['1420 Kettner Blvd #100, San Diego, CA 92101', '3919A Iberville St, New Orleans, LA 70119'],
  },
  {
    icon: Award,
    title: 'Certifications',
    lines: ['E-Pro · CRB · RENE', 'C-RETS · SRS · BPOR Certified'],
  },
]

const steps = [
  'Share your goals — whether you\u2019re buying, selling, developing, or investing in California or Louisiana.',
  'We deliver a tailored market analysis, valuation, or development strategy built around your objectives.',
  'We represent you through negotiation, due diligence, and closing to protect and grow your real estate wealth.',
]

export default function RealEstatePage() {
  return (
    <main className="bg-white">
      <Navbar />
      <PageHero
        eyebrow="California & Louisiana Real Estate"
        title="Buy, sell, develop, and invest with proven"
        highlight="expertise"
        description="From luxury California listings to historic New Orleans properties — plus project planning, development consulting, portfolio management, and risk analysis — we help you build lasting real estate wealth."
        primaryCta="Get a Free Consultation"
        secondaryCta="View Our Services"
      />
      <FeatureGrid
        eyebrow="Real Estate Services"
        heading="Full-service representation across two markets."
        intro="Whether you're a first-time buyer, a seasoned investor, or a developer, our coast-to-coast expertise covers every stage of the real estate journey."
        items={services}
      />
      <ConsultationSection
        eyebrow="Let's Work Together"
        heading="Get a free real estate consultation."
        intro="Tell us what you're looking to accomplish and we'll reach out within one business day with a plan tailored to your market and goals."
        formTitle="Get a Free Consultation"
        formSubtitle="Serving buyers, sellers, and investors across California and Louisiana."
        services={[
          'California Real Estate',
          'Louisiana Real Estate',
          'Project Planning',
          'Development Consulting',
          'Portfolio Management',
          'Risk Analysis',
        ]}
        showLocations
        infoHeading="Connect With Your Agent"
        infoRows={infoRows}
        steps={steps}
        disclaimer="Real estate services provided through Real Brokerage Technologies (CA DRE# 02113994) and John Anthony Realty LLC (Louisiana). All information deemed reliable but not guaranteed. Equal Housing Opportunity."
      />
      <PageLinks />
      <PageFooter
        tagline="Top-producing real estate representation across California and Louisiana — covering residential sales, investment property, development consulting, and portfolio strategy."
        blocks={[
          {
            heading: 'California',
            lines: [
              'Agent | Real Brokerage Technologies',
              '1420 Kettner Blvd #100',
              'San Diego, CA 92101',
              { label: 'ocrealestate.ca', href: 'https://ocrealestate.ca' },
              'DRE# 02113994',
            ],
          },
          {
            heading: 'Louisiana',
            lines: [
              'John Anthony Realty LLC',
              'Lic #995683628 | Broker Lic #99568358',
              '3919A Iberville St',
              'New Orleans, LA 70119',
              { label: 'johnanthonyrealty.com', href: 'https://johnanthonyrealty.com' },
              'E-Pro, CRB, RENE, C-RETS, SRS, BPOR Certified',
            ],
          },
        ]}
        legal="© 2026 GoFindWealth · California real estate services through Real Brokerage Technologies, CA DRE# 02113994, 1420 Kettner Blvd #100, San Diego, CA 92101 · Louisiana real estate services through John Anthony Realty LLC, Lic #995683628, Broker Lic #99568358, 3919A Iberville St, New Orleans, LA 70119. All information is deemed reliable but not guaranteed and should be independently verified. Equal Housing Opportunity."
      />
    </main>
  )
}
