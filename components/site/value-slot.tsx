'use client'

import { type ReactNode, useEffect, useRef, useState } from 'react'

type ValueSlotProps = {
  /** Adds extra reel ticks, reel-stop thunks, coin shimmer and a longer jackpot fanfare. */
  moreSounds?: boolean
  triggerLabel?: ReactNode
  triggerClassName?: string
}

export function ValueSlot({
  moreSounds = false,
  triggerLabel = 'Open value slot',
  triggerClassName,
}: ValueSlotProps) {
  const [open, setOpen] = useState(false)

  const overlayRef = useRef<HTMLDivElement>(null)
  const windowRef = useRef<HTMLDivElement>(null)
  const coinsRef = useRef<HTMLDivElement>(null)
  const giftRef = useRef<HTMLButtonElement>(null)
  const againRef = useRef<HTMLButtonElement>(null)
  const giftcardRef = useRef<HTMLDivElement>(null)
  const leverRef = useRef<HTMLDivElement>(null)
  const noteRef = useRef<HTMLParagraphElement>(null)

  const audioCtxRef = useRef<AudioContext | null>(null)
  const lastNRef = useRef(0)
  const busyRef = useRef(false)

  const gifts = [
    {
      title: '12 months of telemedicine — $0 virtual visits',
      body: '24/7/365 access to board-certified physicians for your team and their families from anywhere. Activate after membership is issued at ActivateMyAward.com.',
    },
    {
      title: '12 months of Combined Cares discounts',
      body: 'Prescription, LASIK, routine lab, diabetic-supply, and hearing-care discounts. Activate at CombinedCares.com after you enroll.',
    },
  ]

  // Lock body scroll while the machine is open.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => {
      const el = windowRef.current?.querySelector<HTMLInputElement>('#gfwvs-headcount')
      el?.focus()
    }, 50)
    return () => {
      document.body.style.overflow = prev
      clearTimeout(t)
    }
  }, [open])

  function ctx() {
    if (!audioCtxRef.current) {
      const AC = window.AudioContext || (window as any).webkitAudioContext
      audioCtxRef.current = new AC()
    }
    return audioCtxRef.current
  }

  function beep(freq: number, t: number, dur: number, type: OscillatorType = 'square') {
    try {
      const a = ctx()
      if (!a) return
      const o = a.createOscillator()
      const g = a.createGain()
      o.type = type
      o.frequency.value = freq
      g.gain.setValueAtTime(0.0001, a.currentTime)
      g.gain.exponentialRampToValueAtTime(0.18, a.currentTime + 0.01)
      g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + dur)
      o.connect(g)
      g.connect(a.destination)
      o.start(a.currentTime + t)
      o.stop(a.currentTime + t + dur + 0.02)
    } catch (e) {
      /* no-op */
    }
  }

  function clickSound() {
    beep(180, 0, 0.03, 'square')
    beep(90, 0.03, 0.05, 'square')
    beep(1400, 0.06, 0.02, 'square')
  }

  // Extra: a mechanical lever pull whoosh (only when moreSounds).
  function leverSound() {
    if (!moreSounds) return
    beep(320, 0, 0.14, 'sawtooth')
    beep(160, 0.08, 0.18, 'sawtooth')
    beep(70, 0.22, 0.16, 'square')
  }

  // Extra: a short tick played on each spin frame (only when moreSounds).
  function tickSound() {
    if (!moreSounds) return
    beep(1200, 0, 0.012, 'square')
  }

  // Extra: three staggered reel-stop thunks (only when moreSounds).
  function reelStopSounds() {
    if (!moreSounds) return
    beep(240, 0, 0.06, 'square')
    beep(220, 0.14, 0.06, 'square')
    beep(200, 0.28, 0.07, 'square')
  }

  function slotSound() {
    beep(520, 0, 0.08)
    beep(780, 0.09, 0.1)
    beep(1040, 0.2, 0.16, 'triangle')
    beep(1320, 0.36, 0.22, 'triangle')
    if (moreSounds) {
      // Longer celebratory arpeggio on top of the base jingle.
      beep(1560, 0.52, 0.16, 'triangle')
      beep(1760, 0.66, 0.18, 'triangle')
      beep(2093, 0.82, 0.26, 'triangle')
      beep(1046, 0.82, 0.3, 'sine')
    }
  }

  // Extra: shimmer that plays as coins fall (only when moreSounds).
  function coinShimmer() {
    if (!moreSounds) return
    for (let i = 0; i < 6; i++) {
      beep(1600 + Math.random() * 900, i * 0.08, 0.05, 'sine')
    }
  }

  function giftSound() {
    beep(880, 0, 0.09, 'triangle')
    beep(1320, 0.1, 0.14, 'triangle')
    if (moreSounds) beep(1760, 0.24, 0.2, 'triangle')
  }

  function rain() {
    const coins = coinsRef.current
    if (!coins) return
    coins.innerHTML = ''
    for (let i = 0; i < 18; i++) {
      const d = document.createElement('i')
      d.className = 'gfwvs-coin'
      d.style.left = 8 + Math.random() * 84 + '%'
      d.style.animationDelay = Math.random() * 180 + 'ms'
      coins.appendChild(d)
    }
  }

  function fmt(n: number) {
    return '$' + n.toLocaleString('en-US')
  }

  function askHtml(value: string | number = '') {
    return (
      '<div class="gfwvs-ask">Enter how many employees do you have?' +
      '<input id="gfwvs-headcount" type="number" min="1" max="5000" inputmode="numeric" placeholder="e.g. 25" value="' +
      value +
      '" /></div>'
    )
  }

  function pull() {
    const el = windowRef.current?.querySelector<HTMLInputElement>('#gfwvs-headcount')
    const n = parseInt((el && el.value) || '', 10)
    if (!n || n < 1) {
      el?.focus()
      return
    }
    if (busyRef.current) return
    busyRef.current = true
    lastNRef.current = Math.min(n, 5000)

    leverRef.current?.classList.add('pulled')
    setTimeout(() => leverRef.current?.classList.remove('pulled'), 420)
    clickSound()
    leverSound()

    const faces = ['7', '$', '★', 'C', '12']
    function stripHtml(cls: string) {
      const cells = faces
        .concat(faces)
        .map((s) => '<div class="gfwvs-sym">' + s + '</div>')
        .join('')
      return (
        '<div class="gfwvs-reel"><div class="gfwvs-glass"></div><div class="gfwvs-strip spin ' +
        cls +
        '">' +
        cells +
        '</div></div>'
      )
    }
    if (windowRef.current) {
      windowRef.current.innerHTML =
        '<div class="gfwvs-reels">' + stripHtml('r1') + stripHtml('r2') + stripHtml('r3') + '</div>'
    }

    let ticks = 0
    const iv = setInterval(() => {
      ticks++
      tickSound()
      if (ticks > 14) {
        clearInterval(iv)
        reelStopSounds()
        const total = lastNRef.current * 12000
        if (windowRef.current) {
          windowRef.current.innerHTML =
            '<div class="gfwvs-payout">Team value unlocked<b id="gfwvs-count">$0</b>for ' +
            lastNRef.current +
            ' employees × $12,000</div>'
        }
        let cur = 0
        const step = Math.max(Math.round(total / 24), 1)
        const c = setInterval(() => {
          cur = Math.min(total, cur + step)
          const count = windowRef.current?.querySelector('#gfwvs-count')
          if (count) count.textContent = fmt(cur)
          if (cur >= total) clearInterval(c)
        }, 30)
        slotSound()
        rain()
        coinShimmer()
        if (giftRef.current) giftRef.current.style.display = 'block'
        if (againRef.current) againRef.current.style.display = 'block'
        busyRef.current = false
      }
    }, 70)
  }

  function onGift() {
    const g = gifts[Math.floor(Math.random() * gifts.length)]
    if (giftcardRef.current) {
      giftcardRef.current.className = 'gfwvs-giftcard show'
      giftcardRef.current.innerHTML =
        '<div class="tag">Surprise gift · Combined family</div><h3>' +
        g.title +
        '</h3><p>' +
        g.body +
        '</p>'
    }
    giftSound()
  }

  function onAgain() {
    if (giftcardRef.current) {
      giftcardRef.current.className = 'gfwvs-giftcard'
      giftcardRef.current.innerHTML = ''
    }
    if (giftRef.current) giftRef.current.style.display = 'none'
    if (againRef.current) againRef.current.style.display = 'none'
    if (windowRef.current) windowRef.current.innerHTML = askHtml(lastNRef.current || '')
    if (moreSounds) beep(660, 0, 0.05, 'square')
  }

  const shareUrl = 'https://gofindwealth.com/tech'
  const shareText =
    "Pull the lever — see the Chubb Combined team value at $0 employer cost. Life doesn't have to be a gamble."

  function flash(msg: string) {
    if (!noteRef.current) return
    noteRef.current.textContent = msg
    noteRef.current.className = 'gfwvs-share-note show'
    setTimeout(() => {
      if (noteRef.current) noteRef.current.className = 'gfwvs-share-note'
    }, 3200)
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl + ' — ' + shareText)
      return true
    } catch (e) {
      return false
    }
  }

  async function onShare(net: string) {
    if (moreSounds) beep(1040, 0, 0.05, 'sine')
    if (net === 'facebook') {
      window.open(
        'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(shareUrl),
        '_blank',
        'noopener,width=640,height=540',
      )
      return
    }
    if (net === 'linkedin') {
      window.open(
        'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(shareUrl),
        '_blank',
        'noopener,width=640,height=540',
      )
      return
    }
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Chubb Combined team value', text: shareText, url: shareUrl })
        return
      } catch (e) {
        /* fall through to copy */
      }
    }
    await copyLink()
    if (net === 'instagram') flash('Link copied. Open Instagram and paste in a Story or post.')
    else flash('Link copied. Open TikTok and paste in your post or bio.')
  }

  return (
    <div className="gfwvs">
      <style>{slotStyles}</style>

      <button
        type="button"
        className={triggerClassName ?? 'gfwvs-launch'}
        onClick={() => setOpen(true)}
      >
        {triggerLabel}
      </button>

      <div
        ref={overlayRef}
        className={'gfwvs-overlay' + (open ? ' open' : '')}
        role="dialog"
        aria-modal="true"
        aria-labelledby="gfwvs-title"
        onClick={(e) => {
          if (e.target === overlayRef.current) setOpen(false)
        }}
      >
        <div className="cabinet">
          <div className="body">
            <button className="close" type="button" aria-label="Close" onClick={() => setOpen(false)}>
              &times;
            </button>
            <div className="lights">
              {Array.from({ length: 9 }).map((_, i) => (
                <i key={i} />
              ))}
            </div>
            <div className="marquee">
              <div className="marquee-window">
                <span>
                  Life doesn&apos;t have to be a gamble. &nbsp;&diams;&nbsp; Attract the Best! Keep Your most valuable
                  resource - Your People! &nbsp;&diams;&nbsp; Easy Onboarding! &nbsp;&diams;&nbsp; Call Ian Cockburn
                  Direct: 504 615-2333. to sign up today! &nbsp;&diams;&nbsp; Life doesn&apos;t have to be a gamble.
                  &nbsp;&diams;&nbsp; Attract the Best! Keep Your most valuable resource - Your People!
                  &nbsp;&diams;&nbsp; Easy Onboarding! &nbsp;&diams;&nbsp; Call Ian Cockburn Direct: 504 615-2333. to
                  sign up today! &nbsp;&diams;&nbsp;
                </span>
              </div>
            </div>
            <div className="face">
              <div className="brand">ZERO COST TO EMPLOYERS</div>
              <h2 id="gfwvs-title">
                Pull the Lever, see the total value that Chubb Combined gives to your team, at $0 cost to you!
              </h2>
              <div
                className="window"
                ref={windowRef}
                dangerouslySetInnerHTML={{ __html: askHtml() }}
              />
              <div className="tray" />
              <div className="sharebar" aria-label="Share this machine">
                <span className="lbl">SHARE</span>
                <button type="button" title="Facebook" onClick={() => onShare('facebook')}>
                  f
                </button>
                <button type="button" title="LinkedIn" onClick={() => onShare('linkedin')}>
                  in
                </button>
                <button type="button" title="Instagram" onClick={() => onShare('instagram')}>
                  IG
                </button>
                <button type="button" title="TikTok" onClick={() => onShare('tiktok')}>
                  TT
                </button>
              </div>
              <p className="gfwvs-share-note" ref={noteRef} />
              <div className="btns">
                <button className="act gift" ref={giftRef} type="button" onClick={onGift}>
                  SURPRISE GIFT
                </button>
                <button className="act again" ref={againRef} type="button" onClick={onAgain}>
                  SPIN AGAIN
                </button>
              </div>
              <div className="agent">
                Your Free Supplemental Benefits Employee &mdash; Ian Cockburn{' '}
                <a href="tel:5046152333">(504) 615-2333</a>
              </div>
              <div className="gfwvs-giftcard" ref={giftcardRef} />
              <p className="fine">
                Fun estimator only — not a quote, not a guarantee, and not an insurance contract. Combined Insurance
                Company of America, a Chubb company. Value figure is marketing illustration ($12,000 × employees).
                Surprise gift describes complimentary Link2Wellness telemedicine or Combined Cares discount access
                offered with enrollment where available. Availability varies by state.
              </p>
              <div className="coins" ref={coinsRef} />
            </div>
          </div>
          <div className="lever-house">
            <div
              className="lever"
              ref={leverRef}
              role="button"
              tabIndex={0}
              aria-label="Pull lever to see team value"
              onClick={pull}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  pull()
                }
              }}
            >
              <div className="knob" />
              <div className="shaft" />
              <div className="base" />
              <div className="pull-hint">PULL</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const slotStyles = `
  .gfwvs { display: inline-block; }
  .gfwvs-launch { background:#1A73E8; color:#fff; border:0; font:700 16px/1 inherit; padding:16px 22px; cursor:pointer; border-radius:4px; }
  .gfwvs-launch:hover { filter:brightness(1.05); }

  .gfwvs-overlay { position:fixed; inset:0; background:radial-gradient(ellipse at center, rgba(20,16,8,.55), rgba(0,0,0,.88)); display:none; align-items:center; justify-content:center; z-index:99999; padding:12px; }
  .gfwvs-overlay.open { display:flex; }
  .gfwvs-overlay * { box-sizing:border-box; }

  .gfwvs-overlay .cabinet { display:flex; align-items:stretch; gap:0; font-family:Helvetica,Arial,sans-serif; }
  .gfwvs-overlay .body {
    width: min(340px, calc(100vw - 110px));
    background:
      linear-gradient(90deg, rgba(0,0,0,.45), transparent 10%, transparent 90%, rgba(255,220,140,.08) 96%, rgba(0,0,0,.3)),
      linear-gradient(#5a3d16, #2a1b0a 28%, #1a1108 70%, #0c0906);
    border: 10px solid #d4af37;
    border-bottom-width: 16px;
    border-radius: 8px 8px 4px 4px;
    box-shadow:
      10px 0 0 #6b4a14,
      14px 10px 0 #4a320e,
      18px 18px 28px rgba(0,0,0,.5),
      inset 0 2px 0 rgba(255,230,150,.45),
      inset 0 -8px 14px rgba(0,0,0,.35);
    position: relative;
    color:#fff;
  }
  .gfwvs-overlay .body:after {
    content:""; position:absolute; left:10px; right:10px; bottom:8px; height:10px;
    background: linear-gradient(#1a1a1a, #000); border-radius: 2px; pointer-events:none;
  }
  .gfwvs-overlay .lights { display:flex; gap:5px; justify-content:center; padding:7px 8px 0; }
  .gfwvs-overlay .lights i { width:8px; height:8px; border-radius:50%; background:#f5c542; box-shadow:0 0 6px #f5c542; animation:gfwvs-blink 1.2s infinite alternate; }
  .gfwvs-overlay .lights i:nth-child(odd) { animation-delay:.4s; background:#fff3b0; }
  @keyframes gfwvs-blink { from { opacity:.35 } to { opacity:1 } }

  .gfwvs-overlay .marquee { padding:6px 12px 10px; }
  .gfwvs-overlay .marquee-window { height:44px; overflow:hidden; background:#100c04; border:3px solid #e8c547; box-shadow: inset 0 0 16px rgba(232,197,71,.28), 0 0 0 2px #6a5010; white-space:nowrap; }
  .gfwvs-overlay .marquee-window span {
    display:inline-block; font-family:"Times New Roman",serif; font-size:16px; line-height:38px; color:#f6d56b;
    text-shadow: 0 1px 0 #5a4008, 0 0 10px rgba(246,213,107,.55); animation: gfwvs-ride 16s linear infinite; padding-left:100%;
  }
  @keyframes gfwvs-ride { 0%{transform:translateX(0)} 100%{transform:translateX(-100%)} }

  .gfwvs-overlay .face { padding: 8px 14px 14px; position:relative; overflow:hidden; }
  .gfwvs-overlay .brand { text-align:center; font-size:10px; letter-spacing:.16em; font-weight:800; color:#f6d56b; margin: 2px 0 8px; }
  .gfwvs-overlay .face h2 { margin:0 0 10px; font-size:15px; line-height:1.3; text-align:center; font-weight:800; color:#fff; }

  .gfwvs-overlay .window {
    background: linear-gradient(180deg, rgba(255,255,255,.07), transparent 30%), #07080a;
    border: 6px solid #b8891f; outline: 2px solid #6a5010; border-radius: 4px; padding: 12px; text-align:center;
    min-height: 132px; display:grid; place-items:center; box-shadow: inset 0 10px 18px rgba(255,255,255,.05), inset 0 -8px 16px rgba(0,0,0,.45);
  }
  .gfwvs-overlay .gfwvs-ask { font-size:13px; color:#eee; }
  .gfwvs-overlay .gfwvs-ask input { width:100%; margin-top:8px; font-size:30px; font-weight:900; text-align:center; border:0; background:#12151b; color:#f6d56b; padding:8px; border-radius:4px; }
  .gfwvs-overlay .gfwvs-reels { display:flex; gap:8px; width:100%; height:92px; perspective: 420px; }
  .gfwvs-overlay .gfwvs-reel { flex:1; position:relative; overflow:hidden; border-radius:6px; transform: rotateY(-12deg); transform-style: preserve-3d; background:#0b0b0d;
    box-shadow: 6px 0 10px rgba(0,0,0,.45), inset 10px 0 12px rgba(0,0,0,.55), inset -8px 0 10px rgba(255,255,255,.07); }
  .gfwvs-overlay .gfwvs-reel:nth-child(2) { transform: rotateY(0deg); }
  .gfwvs-overlay .gfwvs-reel:nth-child(3) { transform: rotateY(12deg); }
  .gfwvs-overlay .gfwvs-reel:before, .gfwvs-overlay .gfwvs-reel:after { content:""; position:absolute; left:0; right:0; height:18px; z-index:3; pointer-events:none; }
  .gfwvs-overlay .gfwvs-reel:before { top:0; background:linear-gradient(#000, transparent); }
  .gfwvs-overlay .gfwvs-reel:after { bottom:0; background:linear-gradient(transparent, #000); }
  .gfwvs-overlay .gfwvs-glass { position:absolute; inset:0; z-index:4; pointer-events:none; background: linear-gradient(90deg, rgba(0,0,0,.45), transparent 22%, rgba(255,255,255,.12) 48%, transparent 70%, rgba(0,0,0,.4)); }
  .gfwvs-overlay .gfwvs-strip { display:flex; flex-direction:column; align-items:center; animation:none; }
  .gfwvs-overlay .gfwvs-strip.spin { animation: gfwvs-drum 0.12s linear infinite; }
  .gfwvs-overlay .gfwvs-strip.spin.r2 { animation-duration: .1s; }
  .gfwvs-overlay .gfwvs-strip.spin.r3 { animation-duration: .08s; }
  .gfwvs-overlay .gfwvs-sym { height:92px; display:grid; place-items:center; font-weight:900; font-size:34px; color:#f6d56b; text-shadow: 0 3px 0 #3a2a00, 0 0 10px rgba(246,213,107,.25); width:100%; }
  @keyframes gfwvs-drum { from { transform: translateY(0); } to { transform: translateY(-92px); } }
  .gfwvs-overlay .gfwvs-payout { font-size:12px; color:#9aa; }
  .gfwvs-overlay .gfwvs-payout b { display:block; color:#f6d56b; font-size:30px; line-height:1.1; margin:4px 0; }

  .gfwvs-overlay .tray { margin-top:12px; height:22px; background: linear-gradient(#2a2a2a, #0a0a0a); border: 2px solid #b8891f; border-radius: 0 0 40px 40px / 0 0 18px 18px; box-shadow: inset 0 4px 6px rgba(0,0,0,.6); }

  .gfwvs-overlay .btns { display:flex; gap:8px; margin-top:10px; }
  .gfwvs-overlay button.act { flex:1; border:0; cursor:pointer; font-weight:800; padding:11px 8px; border-radius:4px; font-size:12px; }
  .gfwvs-overlay .gift { background:#e8c547; color:#1a1404; display:none; }
  .gfwvs-overlay .again { background:#2a2418; color:#f6d56b; display:none; border:1px solid #b8891f; }

  .gfwvs-overlay .agent { margin-top:8px; text-align:center; color:#f6d56b; font-size:11px; font-weight:700; line-height:1.35; padding:0 4px; }
  .gfwvs-overlay .agent a { color:#f6d56b; text-decoration:none; }

  .gfwvs-overlay .gfwvs-giftcard { display:none; margin-top:10px; background:#fff; color:#212529; border-radius:6px; padding:10px; text-align:left; }
  .gfwvs-overlay .gfwvs-giftcard.show { display:block; }
  .gfwvs-overlay .gfwvs-giftcard .tag { font-size:10px; font-weight:800; letter-spacing:.08em; color:#00857C; text-transform:uppercase; }
  .gfwvs-overlay .gfwvs-giftcard h3 { margin:4px 0 6px; font-size:15px; }
  .gfwvs-overlay .gfwvs-giftcard p { margin:0; font-size:12px; color:#445; }

  .gfwvs-overlay .sharebar { display:flex; align-items:center; justify-content:center; gap:8px; margin-top:10px; padding:8px 4px 2px; }
  .gfwvs-overlay .sharebar .lbl { font-size:10px; letter-spacing:.14em; font-weight:800; color:#cbb56a; margin-right:2px; }
  .gfwvs-overlay .sharebar button { width:48px; height:48px; border-radius:50%; border:2px solid #d4af37; cursor:pointer; font-size:18px; font-weight:900; color:#1a1404; line-height:1;
    background: radial-gradient(circle at 30% 30%, #fff3c4, #e8c547 55%, #b8891f); box-shadow: 0 3px 0 #6b4a14, inset 0 1px 0 #fff6d0; display:inline-flex; align-items:center; justify-content:center; padding:0; }
  .gfwvs-overlay .sharebar button:active { transform:translateY(2px); box-shadow:0 1px 0 #6b4a14; }
  .gfwvs-overlay .gfwvs-share-note { display:none; text-align:center; font-size:10px; color:#f6d56b; margin-top:4px; }
  .gfwvs-overlay .gfwvs-share-note.show { display:block; }
  .gfwvs-overlay .fine { margin-top:8px; font-size:9px; color:#8b9198; line-height:1.35; }
  .gfwvs-overlay .close { position:absolute; top:6px; right:8px; background:transparent; border:0; color:#cbb; font-size:22px; cursor:pointer; z-index:3; }
  .gfwvs-overlay .coins { position:absolute; inset:0; pointer-events:none; overflow:hidden; }
  .gfwvs-overlay .gfwvs-coin { position:absolute; top:-12px; width:10px; height:10px; border-radius:50%; background:#e8c547; animation:gfwvs-fall 900ms linear forwards; }
  @keyframes gfwvs-fall { to { transform:translateY(460px) rotate(220deg); opacity:0; } }

  .gfwvs-overlay .lever-house {
    width: 78px; align-self: stretch; margin-left: -2px;
    background: linear-gradient(90deg, rgba(0,0,0,.25), transparent 40%, rgba(255,220,140,.12)), linear-gradient(#3a2a12, #1a1108);
    border: 6px solid #d4af37; border-left: 0; border-radius: 0 10px 10px 0;
    display:flex; flex-direction:column; align-items:center; justify-content:stretch; padding: 12px 0 16px;
    box-shadow: 8px 0 0 #6b4a14, 12px 10px 18px rgba(0,0,0,.35), inset 0 2px 0 rgba(255,230,150,.35);
  }
  .gfwvs-overlay .lever { width: 70px; flex: 1; display:flex; flex-direction:column; align-items:center; justify-content:flex-end; cursor:pointer; user-select:none; -webkit-tap-highlight-color:transparent; }
  .gfwvs-overlay .knob { width:58px; height:58px; border-radius:50%; background: radial-gradient(circle at 32% 28%, #ff9a9a, #c4162a 46%, #5a0a12); border: 4px solid #e8c547; box-shadow: 0 8px 0 #3a070c, 0 0 16px rgba(196,22,42,.35); z-index:2; }
  .gfwvs-overlay .shaft { width:13px; flex: 1; min-height: 220px; background: linear-gradient(90deg, #f2f0ea, #8a8a8a 38%, #e8e4d8); border-radius:3px; transform-origin: bottom center; box-shadow: 3px 0 0 #333, 6px 8px 8px rgba(0,0,0,.35); }
  .gfwvs-overlay .knob, .gfwvs-overlay .shaft { transition: transform .28s cubic-bezier(.2,.8,.2,1); }
  .gfwvs-overlay .lever.pulled .shaft { transform: rotate(32deg); }
  .gfwvs-overlay .lever.pulled .knob { transform: translate(24px, 40px); }
  .gfwvs-overlay .base { width:36px; height:18px; background:#d4af37; border-radius:3px 3px 8px 8px; margin-top:-1px; }
  .gfwvs-overlay .pull-hint { margin-top:6px; font-size:10px; letter-spacing:.18em; color:#f6d56b; font-weight:900; }
  .gfwvs-overlay .lever:hover .knob { filter: brightness(1.1); }
`
