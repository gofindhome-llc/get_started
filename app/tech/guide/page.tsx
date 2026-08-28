import type { Metadata } from 'next'
import { Lato } from 'next/font/google'

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700', '900'],
  variable: '--font-lato',
})

export const metadata: Metadata = {
  title: 'Secure Your Scale & Keep Your People | GoFindWealth',
  description:
    'The essential protection guide for business owners. Chubb Combined cash benefits, LegalShield, and the GoFindWealth difference — one call, complete protection.',
  alternates: {
    canonical: 'https://gofindwealth.com/tech/guide',
  },
}

const benefits = [
  {
    name: 'Telehealth',
    desc: '24/7 virtual doctor access for employees and their families. No copay, no waiting room. Prescriptions included.',
  },
  {
    name: 'Hospital benefits',
    desc: 'Cash paid directly for each day in the hospital. Covers what health insurance doesn\u2019t — deductibles, gaps, living expenses.',
  },
  {
    name: 'Critical illness',
    desc: 'Lump sum cash payout on diagnosis of heart attack, stroke, organ failure or major illness.',
  },
  {
    name: 'Cancer insurance',
    desc: 'Cash benefits from first diagnosis through treatment — chemo, radiation, surgery, and recovery costs.',
  },
  {
    name: 'Disability income',
    desc: 'Monthly cash when an employee can\u2019t work due to injury or illness. Keeps rent paid and lights on.',
  },
  {
    name: 'AD&D',
    desc: 'Cash benefit to employee or family after a serious accident. Hospitality is a high-risk industry.',
  },
  {
    name: 'Pharmacy discount',
    desc: 'Combined Cares discount cards save employees up to 80% on prescriptions — no waiting period.',
  },
  {
    name: 'Accident insurance',
    desc: 'Cash paid after an on- or off-job accident — ER visits, broken bones, burns, follow-up care.',
  },
]

const lowCost = [
  {
    title: 'Finding and keeping good employees',
    body: 'Benefits are your #1 recruitment and retention tool in hospitality.',
  },
  {
    title: 'When something happens, get them back',
    body: 'Cash benefits paid directly to employees help them recover and return to work faster.',
  },
  {
    title: 'Providing affordable benefits',
    body: 'Compete with larger employers without the large employer price tag.',
  },
  {
    title: 'Reduced tax liability for all',
    body: 'Section 125 cafeteria plan structures reduce payroll taxes for employers and employees alike.',
  },
]

const legal = [
  { title: '24/7 attorney access', body: 'Emergency legal help anytime.' },
  { title: 'Attorney letters and calls', body: 'On your behalf, on law firm letterhead.' },
  { title: 'Compliance & business formation', body: 'Debt collection and business setup support.' },
  { title: 'Contract and lease review', body: 'Vendor, employee, and supplier agreements.' },
  { title: 'IRS audit protection', body: 'Personal and business coverage.' },
  { title: '900+ lawyers nationwide', body: 'Available 24/7/365 across the US.' },
]

const pillars = [
  { head: 'PROTECT', items: ['CHUBB\u00ae Insurance', 'LegalShield\u00ae', 'Long term care'] },
  { head: 'STABILITY', items: ['Life insurance', 'Disability income', 'Group benefits'] },
  { head: 'GROW', items: ['Alternative loans', 'Real estate', 'Investments'] },
]

const reviewItems = [
  'Complete employee benefits gap analysis',
  'CHUBB\u00ae Combined cash benefits review',
  'LegalShield\u00ae options for business owners',
  'Tax reduction strategies for your business',
  'Loan and financing options for growth',
  'Section 125 cafeteria plan setup',
]

export default function GuidePage() {
  return (
    <div className={`${lato.variable} guide-page`}>
      <style>{guideStyles}</style>
      <div className="bar" />
      <div className="wrap">
        <header className="top">
          <img
            className="brand-logo"
            src="/chubb-benefits-combined.jpeg"
            alt="Chubb Benefits Combined"
          />
          <a className="back" href="/tech">
            ← Back to /tech
          </a>
        </header>

        <p className="eyebrow">The essential protection guide for business owners</p>
        <h1>Secure Your Scale &amp; Keep Your People.</h1>
        <p className="sub">
          Get a complimentary 15-minute business protection and employee benefits review.
        </p>

        <blockquote>
          &ldquo;I talk to business owners every week — and it&rsquo;s never the product menu that&rsquo;s keeping them
          up at night. It&rsquo;s finding good people, and watching them walk out the door the moment life throws a
          curveball. That&rsquo;s exactly why I put this guide together for you.&rdquo;
          <cite>— Ian Cockburn, GoFindWealth</cite>
        </blockquote>

        <hr />

        <h2>1 · No or low cost to employers</h2>
        <p className="hint">&ldquo;You don&rsquo;t have to spend more to take care of your team — here&rsquo;s how.&rdquo;</p>
        <ul className="cards">
          {lowCost.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong>
              <span>{item.body}</span>
            </li>
          ))}
        </ul>

        <hr />

        <h2>2 · CHUBB&reg; Combined policies — cash paid directly to your employees</h2>
        <p className="hint">
          &ldquo;Every one of these pays your people directly — not the hospital, not the insurance company.&rdquo;
        </p>
        <p className="lede">
          These are not reimbursement plans. Every benefit below pays cash straight to the insured and their family — no
          middleman, no waiting for a claim to wind through a system.
        </p>
        <ul className="cards two">
          {benefits.map((item) => (
            <li key={item.name}>
              <strong>{item.name}</strong>
              <span>{item.desc}</span>
            </li>
          ))}
        </ul>

        <hr />

        <h2>3 · LegalShield&reg; — your attorney on speed dial</h2>
        <p className="hint">
          &ldquo;Every decision you make comes with legal risk. This puts a lawyer in your corner for less than
          you&rsquo;d think.&rdquo;
        </p>
        <p className="lede">
          Running a business means making legal decisions every day — vendor contracts, lease disputes, employee issues,
          compliance. One call to your attorney used to cost $300/hour. With LegalShield, it&rsquo;s included in your
          monthly membership.
        </p>
        <ul className="cards two">
          {legal.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong>
              <span>{item.body}</span>
            </li>
          ))}
        </ul>
        <p className="lede">
          Don&rsquo;t handle legal issues alone or worry about unpredictable hourly fees. LegalShield gives your business
          affordable access to experienced lawyers for everyday decisions and emergencies alike.
        </p>

        <hr />

        <h2>4 · The GoFindWealth difference — one call, complete protection</h2>
        <p className="hint">&ldquo;You&rsquo;re juggling enough — let me be the one call that handles all of it.&rdquo;</p>
        <div className="pillars">
          {pillars.map((pillar) => (
            <div className="pillar" key={pillar.head}>
              <h3>{pillar.head}</h3>
              <ul>
                {pillar.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="lede">
          Most business owners juggle four or five separate advisors for insurance, legal, loans, and investments. With
          GoFindWealth, Ian Cockburn handles all of it — under one roof, one relationship. You focus on running your
          business. We protect everything you&rsquo;ve built.
        </p>

        <div className="callout">
          <strong>Complimentary business protection review</strong>
          <span>15 minutes. No pressure. Real value.</span>
          <ul>
            {reviewItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <p className="cta-row">
          <a className="btn" href="/tech#review">
            Book your free 15-minute review
          </a>
        </p>

        <p className="quote-close">
          &ldquo;I&rsquo;m not here to sell you insurance — I&rsquo;m here to help you keep the people who make your
          business work.&rdquo; — Ian
        </p>

        <footer>
          <div className="footgrid">
            <div>
              <p className="id">Ian Cockburn · Insurance · Loans · Real Estate</p>
              <p>NMLS# 2647535 · Ins. Lic. #1249365 · Broker# 99568358 · DRE# 02113994</p>
              <p>
                (504) 615-2333 · gofindwealth.com ·{' '}
                <a href="https://www.linkedin.com/in/gofindhome">linkedin.com/in/gofindhome</a>
              </p>
              <p>
                <a href="/">Home</a> · <a href="/tech">/tech</a> · <a href="/mortgage-loans">Mortgage</a> ·{' '}
                <a href="/real-estate">Real Estate</a>
              </p>
            </div>
            <a
              className="liqr"
              href="https://www.linkedin.com/in/gofindhome"
              aria-label="Ian Cockburn on LinkedIn"
            >
              <img src="/qr-linkedin.png" width={92} height={92} alt="QR code to linkedin.com/in/gofindhome" />
              <span>Scan to book free 15-min review</span>
            </a>
          </div>
          <p>
            Not an offer of coverage. Underwritten by Combined Insurance Company of America, a Chubb company. The Chubb
            name is a trademark of Chubb Limited. Products and availability vary by state. Confirm appointment before any
            quote. Voluntary benefits are typically employee-paid.
          </p>
        </footer>
      </div>
    </div>
  )
}

const guideStyles = `
  .guide-page {
    --tp-white: #FFFFFF;
    --tp-char: #212529;
    --tp-teal: #00857C;
    --tp-blue: #1A73E8;
    --tp-muted: #5C6770;
    --tp-rule: #E6E8EA;
    --tp-soft: #F5F7F8;
    background: var(--tp-white);
    color: var(--tp-char);
    font-family: var(--font-lato), Helvetica, Arial, sans-serif;
    line-height: 1.5;
    min-height: 100vh;
  }
  .guide-page * { box-sizing: border-box; margin: 0; padding: 0; }
  .guide-page .bar { height: 10px; background: var(--tp-teal); }
  .guide-page .wrap { max-width: 920px; margin: 0 auto; padding: 36px 28px 80px; }
  .guide-page header.top { display: flex; justify-content: space-between; align-items: center; gap: 16px; margin-bottom: 48px; }
  .guide-page .brand-logo { height: 34px; width: auto; display: block; }
  .guide-page .back { color: var(--tp-teal); text-decoration: none; font-size: 13px; font-weight: 700; white-space: nowrap; }
  .guide-page .back:hover { text-decoration: underline; }
  .guide-page .eyebrow { color: var(--tp-muted); font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; margin-bottom: 14px; }
  .guide-page h1 { font-weight: 900; font-size: clamp(34px, 6vw, 50px); line-height: 1.05; letter-spacing: -0.03em; margin-bottom: 14px; }
  .guide-page .sub { font-weight: 300; font-size: clamp(18px, 3vw, 24px); line-height: 1.3; margin-bottom: 32px; }
  .guide-page blockquote { border-left: 6px solid var(--tp-teal); padding: 6px 0 6px 20px; font-size: 17px; color: var(--tp-char); max-width: 720px; }
  .guide-page blockquote cite { display: block; margin-top: 12px; font-style: normal; font-weight: 700; font-size: 14px; color: var(--tp-muted); }
  .guide-page hr { border: 0; border-top: 1px solid var(--tp-rule); margin: 48px 0; }
  .guide-page h2 { font-size: 22px; font-weight: 700; margin-bottom: 8px; }
  .guide-page h2 + .hint { color: var(--tp-muted); font-size: 14px; margin-bottom: 24px; font-style: italic; }
  .guide-page .lede { font-size: 16px; max-width: 720px; margin: 20px 0; }
  .guide-page .cards { list-style: none; display: grid; grid-template-columns: 1fr; gap: 14px; margin-top: 8px; }
  .guide-page .cards.two { grid-template-columns: 1fr 1fr; }
  .guide-page .cards li { border: 1px solid var(--tp-rule); background: var(--tp-soft); padding: 16px 18px; }
  .guide-page .cards strong { display: block; font-weight: 700; font-size: 15.5px; margin-bottom: 6px; }
  .guide-page .cards span { color: var(--tp-muted); font-size: 14.5px; }
  .guide-page .pillars { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 12px; }
  .guide-page .pillar { border-top: 3px solid var(--tp-teal); padding-top: 14px; }
  .guide-page .pillar h3 { font-size: 13px; letter-spacing: 0.12em; font-weight: 900; color: var(--tp-teal); margin-bottom: 10px; }
  .guide-page .pillar ul { list-style: none; }
  .guide-page .pillar li { font-size: 15px; padding: 4px 0; }
  .guide-page .callout { border-left: 6px solid var(--tp-teal); background: var(--tp-soft); padding: 20px 22px; margin: 36px 0; }
  .guide-page .callout strong { display: block; font-size: 18px; font-weight: 700; margin-bottom: 4px; }
  .guide-page .callout > span { color: var(--tp-muted); font-size: 15px; }
  .guide-page .callout ul { list-style: none; margin-top: 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 8px 20px; }
  .guide-page .callout li { font-size: 14.5px; padding-left: 18px; position: relative; }
  .guide-page .callout li::before { content: "\u2713"; position: absolute; left: 0; color: var(--tp-teal); font-weight: 700; }
  .guide-page .cta-row { display: flex; flex-wrap: wrap; gap: 14px; margin: 12px 0 32px; }
  .guide-page a.btn { display: inline-block; background: var(--tp-blue); color: #fff; text-decoration: none; font-weight: 700; font-size: 14px; padding: 14px 22px; }
  .guide-page a.btn:hover { filter: brightness(1.05); }
  .guide-page .quote-close { font-size: 17px; font-weight: 300; font-style: italic; color: var(--tp-char); max-width: 680px; margin-bottom: 8px; }
  .guide-page footer { margin-top: 56px; padding-top: 20px; border-top: 3px solid var(--tp-teal); color: var(--tp-muted); font-size: 12px; }
  .guide-page footer a { color: var(--tp-char); }
  .guide-page .footgrid { display: flex; justify-content: space-between; gap: 24px; align-items: flex-start; margin-bottom: 16px; }
  .guide-page .liqr { display: flex; flex-direction: column; align-items: center; gap: 6px; text-decoration: none; color: var(--tp-char); font-size: 11px; font-weight: 700; text-align: center; max-width: 120px; }
  .guide-page .liqr img { width: 92px; height: 92px; border: 1px solid var(--tp-rule); }
  .guide-page footer .id { color: var(--tp-char); font-size: 13px; margin-bottom: 10px; }
  @media (max-width: 640px) {
    .guide-page .cards.two { grid-template-columns: 1fr; }
    .guide-page .pillars { grid-template-columns: 1fr; }
    .guide-page .callout ul { grid-template-columns: 1fr; }
    .guide-page header.top { flex-direction: column; align-items: flex-start; gap: 10px; }
  }
`
