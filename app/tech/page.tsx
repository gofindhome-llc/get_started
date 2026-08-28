import type { Metadata } from 'next'
import { Lato } from 'next/font/google'
import { ValueSlot } from '@/components/site/value-slot'

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700', '900'],
  variable: '--font-lato',
})

export const metadata: Metadata = {
  title: 'Close the Benefits Gap | GoFindWealth /tech',
  description:
    'Chubb Combined cash benefits on top of your HDHP. $0 required employer cost. For founders and People leaders hiring against Big Tech without raising burn.',
  alternates: {
    canonical: 'https://gofindwealth.com/tech',
  },
}

const pains = [
  {
    num: '01',
    title: 'Seed team',
    meta: '~10–25 people · pre-A / Seed',
    body: 'You lose offers to companies that look safer, even when your equity is better. A candidate is choosing between your round and a company with a real benefits story. Your HDHP is fine on paper. It does not answer “what if I land in the ER next quarter.” You cannot add a medical rebuild to burn.',
    need: 'Accident + hospital indemnity. Simple enrollment. One sentence People can put in the offer letter.',
  },
  {
    num: '02',
    title: 'Growth team',
    meta: '~40–70 people · Series A–B',
    body: 'Mid-level ICs leave after one expensive health year — and replacement cost shows up on the P&L. Attrition is no longer a vibe. It is 50–150% of salary every time a senior engineer walks. High-deductible plans are doing what they were designed to do for the company. They are not doing enough for the person who just paid $6,000 out of pocket.',
    need: 'Accident, hospital indemnity, and critical illness as a voluntary stack. A CFO-ready story: $0 required OpEx versus the cost of two regrettable exits.',
  },
  {
    num: '03',
    title: 'Established product company',
    meta: '~100+ people · growth / public-path',
    body: 'You are hiring senior ICs against Big Tech total rewards and your benefits look thin in the last round. Comp is close. Equity is complicated. The offer loses on “what happens if something happens.” People and Finance will not open a new cost center for a nice-to-have. They will open a conversation that adds protection without adding burn.',
    need: 'Full Chubb Combined stack — accident, hospital, critical illness, disability, portable life — plus worksite education and a short exec summary. Not a 40-page broker deck.',
  },
]

const stack = [
  { name: 'Accident', desc: 'ER, fractures, outpatient surgery, PT — 24/7' },
  { name: 'Hospital indemnity', desc: 'Daily cash for confinement and ICU' },
  { name: 'Critical illness', desc: 'Lump-sum cash on covered diagnoses' },
  { name: 'Disability income', desc: 'Paycheck replacement when someone cannot ship' },
  { name: 'Life + LTC rider', desc: 'Portable coverage they keep if they leave' },
]

export default function TechPage() {
  return (
    <div className={`${lato.variable} tech-page`}>
      <style>{techStyles}</style>
      <div className="bar" />
      <div className="wrap">
        <header className="top">
          <a className="brand" href="/tech">
            <img
              className="brand-logo"
              src="/chubb-benefits-logo.webp"
              alt="Chubb Benefits"
            />
          </a>
          <nav className="topnav" aria-label="Primary">
            <a href="/">Insurance</a>
            <a href="/mortgage-loans">Mortgage Loans</a>
            <a href="/real-estate">Real Estate</a>
            <a href="/tech" aria-current="page">Tech</a>
          </nav>
        </header>

        <p className="eyebrow">Insurance for Startups · Scaling teams</p>
        <h1>
          Close the
          <br />
          benefits gap.
        </h1>
        <p className="sub">Scale headcount without raising burn.</p>

        <div className="lede">
          <p>
            Most scaling teams have medical. Almost none close the cash gap when an engineer hits a $3–8k out-of-pocket
            event. That is when offer-acceptance slips and regrettable attrition starts.
          </p>
          <p>Chubb Combined pays cash to the employee — not the hospital.</p>
        </div>

        <div className="callout">
          <strong>Zero employer cost.</strong>
          <span>Voluntary payroll deduction. Portable if they leave. No required contribution to the P&amp;L.</span>
        </div>

        <p className="cta-row">
          <a className="btn" href="#review">
            Book a 15-minute review
          </a>
          <a className="btn-secondary" href="/tech/guide">
            Read the protection guide →
          </a>
          <ValueSlot triggerClassName="btn-slot-mini" triggerLabel="Pull the lever →" />
        </p>

        <p className="worth-line">How much is it worth to your team?</p>
        <div className="slot-cta">
          <ValueSlot
            moreSounds
            triggerClassName="btn-slot"
            triggerLabel={
              <>
                Click here to see what Chubb&rsquo;s FREE $12,000 life insurance is worth to you
                <small>$12,000 policy value × every employee · $0 cost to you</small>
              </>
            }
          />
        </div>

        <hr />

        <h2>Three companies. Three different pains.</h2>
        <p className="hint">Same product family. Different pressure. Start with the one that matches your stage.</p>

        {pains.map((pain) => (
          <article className="pain" key={pain.num}>
            <div className="num">{pain.num}</div>
            <div>
              <h3>{pain.title}</h3>
              <p className="meta">{pain.meta}</p>
              <p>{pain.body}</p>
              <p className="need">
                <strong>Need:</strong> {pain.need}
              </p>
            </div>
          </article>
        ))}

        <hr />

        <h2>The stack</h2>
        <p className="hint">Sits on top of medical. Does not replace it.</p>
        <ul className="stack">
          {stack.map((item) => (
            <li key={item.name}>
              <strong>{item.name}</strong>
              <span>{item.desc}</span>
            </li>
          ))}
        </ul>

        <hr />

        <h2>Who this is for</h2>
        <div className="who">
          <p>Founders and CEOs hiring against Big Tech on finite runway.</p>
          <p>Heads of People / VP People building the benefits stack.</p>
          <p>CFOs comparing benefits OpEx to the cost of one exit.</p>
        </div>

        <hr />

        <h2 id="review">15-minute benefits gap review</h2>
        <p className="hint">
          Bring three numbers: headcount, HDHP or not, regrettable exits in the last 12 months.
        </p>

        <form action="https://formsubmit.co/ian70119@yahoo.com" method="POST">
          <input type="hidden" name="_subject" value="GoFindWealth /tech — Benefits Gap Review" />
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_template" value="table" />
          <input type="text" name="_honey" style={{ display: 'none' }} />

          <label htmlFor="name">Name</label>
          <input id="name" name="name" required />

          <label htmlFor="email">Work email</label>
          <input id="email" name="email" type="email" required />

          <label htmlFor="company">Company</label>
          <input id="company" name="company" required />

          <label htmlFor="role">Role</label>
          <input id="role" name="role" placeholder="Founder, Head of People, CFO…" />

          <label htmlFor="headcount">Headcount</label>
          <input id="headcount" name="headcount" />

          <label htmlFor="stage">Stage</label>
          <select id="stage" name="stage" defaultValue="">
            <option value="">Select</option>
            <option>Seed · 10–25</option>
            <option>Growth · 40–70</option>
            <option>Established · 100+</option>
            <option>Other</option>
          </select>

          <label htmlFor="note">What is the pain right now?</label>
          <textarea
            id="note"
            name="note"
            placeholder="Hiring vs Big Tech, attrition after medical events, offer-acceptance…"
          />

          <button type="submit">Send review request</button>
        </form>

        <hr />

        <div className="slot-block">
          <h2>Life doesn&apos;t have to be a gamble.</h2>
          <p className="hint">
            Pull the lever, drop in your headcount, and watch the total Chubb Combined value stack up — at $0 required
            employer cost. Sound on.
          </p>
          <ValueSlot
            moreSounds
            triggerLabel="Pull the lever →"
            triggerClassName="slot-trigger"
          />
        </div>

        <footer>
          <div className="footgrid">
            <div>
              <p className="id">Ian Cockburn · Chubb Combined supplemental specialist</p>
              <p>
                Licensed insurance agent. California Department of Insurance License #4530199 · State of Louisiana
                #1249365 · NPN #22093606.
              </p>
              <p>
                (504) 615-2333 · ian70119@yahoo.com ·{' '}
                <a href="https://www.linkedin.com/in/gofindhome">linkedin.com/in/gofindhome</a>
              </p>
              <p className="footlinks">
                <a href="/">Home</a> · <a href="/mortgage-loans">Mortgage</a> ·{' '}
                <a href="/real-estate">Real Estate</a> · <a href="/tech">Tech</a>
              </p>
            </div>
            <a className="liqr" href="https://www.linkedin.com/in/gofindhome" aria-label="Ian Cockburn on LinkedIn">
              <img src="/qr-linkedin.png" width={92} height={92} alt="QR code to linkedin.com/in/gofindhome" />
              <span>Connect on LinkedIn</span>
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

const techStyles = `
  .tech-page {
    --tp-white: #FFFFFF;
    --tp-char: #212529;
    --tp-teal: #00857C;
    --tp-blue: #1A73E8;
    --tp-navy: #0d1f3c;
    --tp-red: #C62828;
    --tp-yellow: #FFD54A;
    --tp-muted: #5C6770;
    --tp-rule: #E6E8EA;
    background: var(--tp-white);
    color: var(--tp-char);
    font-family: var(--font-lato), Helvetica, Arial, sans-serif;
    line-height: 1.5;
    min-height: 100vh;
  }
  .tech-page * { box-sizing: border-box; margin: 0; padding: 0; }
  .tech-page .bar { height: 10px; background: var(--tp-teal); }
  .tech-page .wrap { max-width: 920px; margin: 0 auto; padding: 36px 28px 80px; }
  .tech-page header.top { display: flex; justify-content: space-between; align-items: center; gap: 24px; flex-wrap: wrap; padding-bottom: 20px; margin-bottom: 48px; border-bottom: 1px solid var(--tp-rule); }
  .tech-page .brand { display: inline-flex; flex-shrink: 0; }
  .tech-page .brand-logo { height: 26px; width: auto; display: block; }
  .tech-page .topnav { display: flex; flex-wrap: wrap; align-items: center; gap: 26px; }
  .tech-page .topnav a { color: var(--tp-muted); text-decoration: none; font-size: 14px; font-weight: 700; transition: color 0.15s ease; }
  .tech-page .topnav a:hover { color: var(--tp-char); }
  .tech-page .topnav a[aria-current="page"] { color: var(--tp-teal); }
  .tech-page .eyebrow { color: var(--tp-muted); font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; margin-bottom: 18px; }
  .tech-page h1 { font-weight: 900; font-size: clamp(36px, 6vw, 52px); line-height: 1.05; letter-spacing: -0.03em; margin-bottom: 14px; }
  .tech-page .sub { font-weight: 300; font-size: clamp(20px, 3vw, 26px); line-height: 1.25; margin-bottom: 36px; }
  .tech-page .lede { font-size: 17px; max-width: 640px; color: var(--tp-char); margin-bottom: 28px; }
  .tech-page .lede p + p { margin-top: 12px; }
  .tech-page .callout { border-left: 6px solid var(--tp-teal); padding: 8px 0 8px 18px; margin: 28px 0 48px; }
  .tech-page .callout strong { display: block; font-size: 18px; margin-bottom: 4px; }
  .tech-page .callout span { color: var(--tp-muted); font-size: 15px; }
  .tech-page a.btn { display: inline-block; background: var(--tp-blue); color: #fff; text-decoration: none; font-weight: 700; font-size: 14px; padding: 14px 22px; }
  .tech-page a.btn:hover { filter: brightness(1.05); }
  .tech-page .cta-row { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 22px; }
  .tech-page a.btn-secondary { display: inline-block; background: var(--tp-red); color: var(--tp-yellow); border: 3px solid var(--tp-blue); text-decoration: none; font-weight: 700; font-size: 14px; padding: 11px 20px; }
  .tech-page a.btn-secondary:hover { filter: brightness(1.06); }
  .tech-page .btn-slot-mini { display: inline-block; background: var(--tp-navy); color: var(--tp-yellow); border: 0; font-family: inherit; font-weight: 800; font-size: 14px; letter-spacing: 0.02em; padding: 14px 22px; cursor: pointer; }
  .tech-page .btn-slot-mini:hover { filter: brightness(1.12); }
  .tech-page hr { border: 0; border-top: 1px solid var(--tp-rule); margin: 56px 0; }
  .tech-page .worth-line { margin: 32px 0 12px; font-weight: 700; font-size: 17px; color: var(--tp-char); }
  .tech-page .slot-cta { margin-bottom: 8px; }
  .tech-page .slot-cta .gfwvs { display: block; }
  .tech-page .btn-slot {
    display: block; width: 100%; max-width: 520px;
    background: var(--tp-blue); color: #fff; border: 0;
    font-family: inherit; font-weight: 700; font-size: 17px; line-height: 1.3;
    padding: 16px 22px; text-align: left; cursor: pointer;
  }
  .tech-page .btn-slot small { display: block; margin-top: 6px; font-weight: 400; font-size: 13px; opacity: 0.9; }
  .tech-page .btn-slot:hover { filter: brightness(1.05); }
  .tech-page .slot-block { margin: 0 0 8px; }
  .tech-page .slot-trigger { display: inline-block; margin-top: 20px; background: var(--tp-red); color: var(--tp-yellow); border: 3px solid var(--tp-blue); font-family: inherit; font-weight: 800; font-size: 15px; letter-spacing: 0.02em; padding: 14px 26px; cursor: pointer; }
  .tech-page .slot-trigger:hover { filter: brightness(1.06); }
  .tech-page h2 { font-size: 22px; font-weight: 700; margin-bottom: 8px; }
  .tech-page h2 + .hint { color: var(--tp-muted); font-size: 14px; margin-bottom: 32px; }
  .tech-page .pain { display: grid; grid-template-columns: 72px 1fr; gap: 8px 24px; margin: 0 0 40px; }
  .tech-page .pain .num { font-weight: 700; color: var(--tp-teal); font-size: 13px; padding-top: 4px; }
  .tech-page .pain h3 { font-size: 20px; font-weight: 700; }
  .tech-page .pain .meta { color: var(--tp-muted); font-size: 13px; margin: 2px 0 10px; }
  .tech-page .pain p { color: var(--tp-char); font-size: 15.5px; max-width: 620px; }
  .tech-page .pain .need { margin-top: 14px; background: var(--tp-navy); color: #fff; font-size: 15.5px; line-height: 1.55; padding: 14px 18px; border-radius: 6px; }
  .tech-page .pain .need strong { color: var(--tp-yellow); text-transform: uppercase; letter-spacing: 0.04em; font-size: 13px; }
  .tech-page .stack { list-style: none; }
  .tech-page .stack li { display: grid; grid-template-columns: 180px 1fr; gap: 16px; padding: 10px 0; border-bottom: 1px solid var(--tp-rule); font-size: 15px; }
  .tech-page .stack strong { font-weight: 700; }
  .tech-page .stack span { color: var(--tp-muted); }
  .tech-page .who { color: var(--tp-muted); font-size: 16px; max-width: 560px; }
  .tech-page .who p { margin-bottom: 8px; }
  .tech-page form { max-width: 520px; }
  .tech-page label { display: block; font-size: 12px; font-weight: 700; margin: 16px 0 6px; }
  .tech-page input, .tech-page select, .tech-page textarea {
    width: 100%; border: 1px solid #D0D5DA; background: #fff; color: var(--tp-char);
    font-family: inherit; font-size: 15px; padding: 10px 12px;
  }
  .tech-page textarea { min-height: 90px; resize: vertical; }
  .tech-page button[type=submit] {
    margin-top: 20px; background: var(--tp-blue); color: #fff; border: 0;
    font-family: inherit; font-weight: 700; font-size: 14px; padding: 14px 22px; cursor: pointer;
  }
  .tech-page footer { margin-top: 56px; padding-top: 20px; border-top: 3px solid var(--tp-teal); color: var(--tp-muted); font-size: 12px; }
  .tech-page footer a { color: var(--tp-char); }
  .tech-page .footgrid { display: flex; justify-content: space-between; gap: 24px; align-items: flex-start; margin-bottom: 16px; }
  .tech-page .liqr { display: flex; flex-direction: column; align-items: center; gap: 6px; text-decoration: none; color: var(--tp-char); font-size: 11px; font-weight: 700; }
  .tech-page .liqr img { width: 92px; height: 92px; border: 1px solid var(--tp-rule); }
  .tech-page footer .id { color: var(--tp-char); font-size: 13px; margin-bottom: 10px; }
  .tech-page footer .footlinks { margin-top: 10px; font-weight: 700; }
  @media (max-width: 640px) {
    .tech-page .pain { grid-template-columns: 1fr; }
    .tech-page .stack li { grid-template-columns: 1fr; gap: 2px; }
    .tech-page header.top { flex-direction: column; align-items: flex-start; gap: 14px; }
    .tech-page .topnav { gap: 18px; }
  }
`
