import type { Metadata } from 'next'
import {
  Banknote,
  Building2,
  FileText,
  TrendingUp,
  Landmark,
  Globe,
  Phone,
  Printer,
  MapPin,
} from 'lucide-react'
import { Navbar } from '@/components/site/navbar'
import { PageHero } from '@/components/site/page-hero'
import { FeatureGrid, type FeatureItem } from '@/components/site/feature-grid'
import { ConsultationSection } from '@/components/site/consultation-section'
import { PageLinks } from '@/components/site/page-links'
import { PageFooter } from '@/components/site/page-footer'

export const metadata: Metadata = {
  title: 'Mortgage Loans | GoFindWealth — HELOC, DSCR & Non-QM Financing',
  description:
    'HELOC, DSCR, Non-QM, alternative-doc and foreign national mortgage loans for high net worth individuals and real estate investors. Fast pre-approvals through Loan Direct.',
}

const loans: FeatureItem[] = [
  {
    icon: Banknote,
    name: 'HELOC Loans',
    desc: 'HELOC for high net worth individuals — unlock liquidity while keeping your portfolio intact. Tap into your wealth without selling your assets.',
    tag: 'Tap Into Your Wealth',
    cta: 'Explore HELOC options',
  },
  {
    icon: Building2,
    name: 'DSCR Loans',
    desc: 'Get approved for DSCR loans in California with no tax returns or personal income required. Competitive rates for rental properties, short-term rentals & portfolio investors with fast pre-approvals.',
    tag: 'Investment Property Financing',
    cta: 'Get pre-approved',
  },
  {
    icon: FileText,
    name: 'Alternative Docs',
    desc: 'Alternative loans for real estate investors — no tax returns, no income verification. Just strong deals backed by bank statements, assets, or property cash flow.',
    tag: 'Built for Investors',
    cta: 'See alt-doc programs',
  },
  {
    icon: TrendingUp,
    name: 'No Ratio for Investors',
    desc: 'Qualify based on the property and your down payment — not a cash-flow ratio. No DSCR ratio investor loans designed for experienced buyers scaling their holdings.',
    tag: 'No DSCR Ratio',
    cta: 'Check eligibility',
  },
  {
    icon: Landmark,
    name: 'Non-QM Loans',
    desc: 'No tax returns or W-2s required on many programs, faster closings than traditional banks, and flexible qualification based on property performance. Perfect for rental portfolios, flips & short-term rentals.',
    tag: 'How Non-QM Works',
    cta: 'Learn about Non-QM',
  },
  {
    icon: Globe,
    name: 'Foreign National Programs',
    desc: 'Designed for international buyers — flexible Non-QM loans most banks won\u2019t touch. Finance U.S. investment property without domestic credit or income documentation.',
    tag: 'Foreign National Advantage',
    cta: 'Talk to a specialist',
  },
]

const infoRows = [
  { icon: Phone, title: 'Direct', lines: ['(504) 615-2333'] },
  { icon: Printer, title: 'Fax', lines: ['(888) 756-1672'] },
  {
    icon: MapPin,
    title: 'Office',
    lines: ['245 Fischer Ave., Ste. A5', 'Costa Mesa, CA 92626'],
  },
]

const steps = [
  'Submit your details and a Loan Direct mortgage officer reviews your scenario — no obligation, no hard credit pull to start.',
  'We match you to the right HELOC, DSCR, Non-QM or alternative-doc program and provide a fast pre-approval.',
  'We handle the paperwork and guide you through closing so you can fund your next deal with confidence.',
]

export default function MortgageLoansPage() {
  return (
    <main className="bg-white">
      <Navbar />
      <PageHero
        eyebrow="Residential & Commercial Mortgage Financing"
        title="Loans built for investors and high net worth"
        highlight="borrowers"
        description="No tax returns. No income verification. Just strong deals. From HELOCs and DSCR to Non-QM and foreign national programs, we close the loans traditional banks won't touch — fast."
        primaryCta="Get a Free Consultation"
        secondaryCta="View Loan Programs"
      />
      <FeatureGrid
        eyebrow="Mortgage Loan Programs"
        heading="Financing for every kind of real estate deal."
        intro="Whether you're unlocking equity, scaling a rental portfolio, or buying as an international investor, there's a program designed for your situation."
        items={loans}
      />
      <ConsultationSection
        eyebrow="Ready to Get Started?"
        heading="Get a free mortgage consultation."
        intro="Tell us about your goals and a licensed Loan Direct mortgage officer will reach out within one business day to map out your financing."
        formTitle="Get a Free Consultation"
        formSubtitle="Residential & commercial lending for investors and high net worth borrowers."
        services={[
          'HELOC Loans',
          'DSCR Loans',
          'Alternative Docs',
          'No Ratio for Investors',
          'Non-QM Loans',
          'Foreign National Programs',
        ]}
        infoHeading="Talk to a Loan Officer"
        infoRows={infoRows}
        steps={steps}
        disclaimer="Mortgage loans arranged through Loan Direct, NMLS #2647535. Loan programs, rates, and terms are subject to change and borrower qualification. This is not a commitment to lend. Equal Housing Opportunity."
      />
      <PageLinks />
      <PageFooter
        tagline="Residential and commercial mortgage financing for real estate investors and high net worth individuals — including the Non-QM, DSCR, and HELOC programs most banks won't offer."
        blocks={[
          {
            heading: 'Loan Direct',
            lines: [
              'Ian Cockburn',
              'Mortgage Loan Officer | Loan Direct',
              'NMLS #2647535',
              'Direct: (504) 615-2333',
              'Fax: (888) 756-1672',
              '245 Fischer Ave., Ste. A5',
              'Costa Mesa, CA 92626',
            ],
          },
          {
            heading: '3rd Coast Lending',
            lines: [
              'Ian Cockburn',
              'NMLS #2640651',
              '337 39th Street',
              'New Orleans, LA 70124',
            ],
          },
          {
            heading: 'Lending',
            lines: [
              { label: 'Residential: www.LoanDirect.us', href: 'https://www.LoanDirect.us' },
              { label: 'Commercial: www.Azura.Capital', href: 'https://www.Azura.Capital' },
            ],
          },
        ]}
        legal="© 2026 GoFindWealth · Mortgage loans arranged through Loan Direct, NMLS #2647535 · 245 Fischer Ave., Ste. A5, Costa Mesa, CA 92626. All loans subject to credit approval and property qualification. Rates and programs subject to change without notice. This is not a commitment to lend or extend credit. Equal Housing Opportunity."
      />
    </main>
  )
}
