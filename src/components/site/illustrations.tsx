/* ------------------------------------------------------------------
   Brand illustrations (inline SVG). They show the kind of thing a
   client receives, not real client work, so they use generic labels
   like "Your business". Decorative by default; pass `label` to make
   one meaningful to screen readers.
   Palette: forest #0e2a1e / #1b4332 / #2d6a4f, cream #f6f3ea, lime #c6f06a
   ------------------------------------------------------------------ */

type Props = { className?: string; label?: string }

function a11y(label?: string) {
  return label ? { role: 'img' as const, 'aria-label': label } : { 'aria-hidden': true as const }
}

const F9 = '#0e2a1e', F7 = '#1b4332', F6 = '#2d6a4f', F5 = '#40916c', CR = '#f6f3ea', CR2 = '#e4e9e0', LI = '#c6f06a', MU = '#9fb8a8'

/** Website + search result + social post: Digital Launch. */
export function LaunchIllustration({ className, label }: Props) {
  return (
    <svg viewBox="0 0 480 340" className={className} {...a11y(label)}>
      <rect x="0" y="0" width="480" height="340" rx="24" fill={F7} />
      <circle cx="420" cy="40" r="90" fill={F6} opacity=".55" />
      {/* browser */}
      <g transform="translate(28 34)">
        <rect width="300" height="214" rx="12" fill={CR} />
        <rect width="300" height="26" rx="12" fill={CR2} />
        <rect y="14" width="300" height="12" fill={CR2} />
        <circle cx="14" cy="13" r="4" fill={MU} /><circle cx="27" cy="13" r="4" fill={MU} /><circle cx="40" cy="13" r="4" fill={MU} />
        <rect x="58" y="8" width="150" height="10" rx="5" fill="#fff" />
        <rect x="0" y="26" width="300" height="88" fill={F9} />
        <rect x="18" y="44" width="150" height="12" rx="4" fill={CR} />
        <rect x="18" y="62" width="120" height="12" rx="4" fill={CR} />
        <rect x="18" y="82" width="70" height="18" rx="9" fill={LI} />
        <rect x="190" y="40" width="92" height="60" rx="8" fill={F6} />
        <path className="rs-anim-draw" pathLength={1} d="M200 88l18-20 14 14 10-10 30 16" stroke={LI} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${18 + i * 92} 128)`}>
            <rect width="80" height="68" rx="8" fill="#fff" stroke={CR2} />
            <rect x="10" y="12" width="22" height="22" rx="6" fill={F5} opacity=".25" />
            <rect x="10" y="42" width="58" height="6" rx="3" fill={MU} />
            <rect x="10" y="54" width="40" height="6" rx="3" fill={CR2} />
          </g>
        ))}
      </g>
      {/* search result card */}
      <g transform="translate(230 196)">
        <g className="rs-anim-float rs-anim-delay-2">
        <rect width="222" height="112" rx="14" fill="#fff" />
        <rect x="16" y="16" width="120" height="10" rx="5" fill={F7} />
        <g fill={LI} stroke={F7} strokeWidth="1">
          {[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`translate(${16 + i * 14} 34)`} d="M6 0l1.8 3.7 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4L.2 4.3l4-.6z" />)}
        </g>
        <rect x="16" y="54" width="180" height="7" rx="3.5" fill={CR2} />
        <rect x="16" y="66" width="140" height="7" rx="3.5" fill={CR2} />
        {['Website', 'Call', 'WhatsApp'].map((t, i) => (
          <g key={t} transform={`translate(${16 + i * 66} 82)`}>
            <rect width="60" height="20" rx="10" fill={i === 0 ? F7 : CR} />
            <text x="30" y="14" textAnchor="middle" fontSize="9" fontFamily="DM Sans, sans-serif" fontWeight="600" fill={i === 0 ? CR : F7}>{t}</text>
          </g>
        ))}
        </g>
      </g>
      {/* phone with social post */}
      <g transform="translate(356 52)">
        <g className="rs-anim-float">
        <rect width="98" height="168" rx="16" fill={F9} />
        <rect x="6" y="10" width="86" height="150" rx="10" fill={CR} />
        <circle cx="20" cy="24" r="7" fill={F5} />
        <rect x="32" y="20" width="44" height="7" rx="3.5" fill={MU} />
        <rect x="12" y="38" width="74" height="74" rx="6" fill={F7} />
        <path d="M24 98l16-20 12 12 10-8 14 16" stroke={LI} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="68" cy="56" r="7" fill={LI} />
        <rect x="12" y="120" width="60" height="6" rx="3" fill={MU} />
        <rect x="12" y="132" width="44" height="6" rx="3" fill={CR2} />
        </g>
      </g>
    </svg>
  )
}

/** Interview notes, then wireframes, then a decision: Product Discovery & Development. */
export function DiscoveryIllustration({ className, label }: Props) {
  return (
    <svg viewBox="0 0 480 340" className={className} {...a11y(label)}>
      <rect width="480" height="340" rx="24" fill={F9} />
      <circle cx="60" cy="300" r="110" fill={F7} />
      {/* sticky notes */}
      {[
        ['Who has the problem?', 28, 36, LI, -4],
        ['What do they use today?', 28, 128, '#e3f6b8', 3],
        ['Would they pay?', 28, 220, CR, -2],
      ].map(([t, x, y, c, r], i) => (
        <g key={t as string} transform={`translate(${x} ${y}) rotate(${r})`}>
          <g className="rs-anim-in" style={{ animationDelay: `${i * 0.25}s` }}>
          <rect width="128" height="76" rx="6" fill={c as string} />
          <foreignObject x="10" y="10" width="108" height="60">
            <p style={{ margin: 0, font: '600 13px/1.25 DM Sans, sans-serif', color: F9 }}>{t as string}</p>
          </foreignObject>
          </g>
        </g>
      ))}
      {/* arrows */}
      <path d="M170 170h36" stroke={LI} strokeWidth="3" strokeLinecap="round" markerEnd="url(#rs-arrow)" />
      <defs>
        <marker id="rs-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0l10 5-10 5z" fill={LI} /></marker>
      </defs>
      {/* two wireframe phones */}
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${222 + i * 112} ${40 + i * 26})`}>
          <rect width="98" height="196" rx="16" fill={CR} />
          <rect x="8" y="12" width="82" height="172" rx="8" fill="#fff" stroke={CR2} />
          <rect x="16" y="24" width="50" height="8" rx="4" fill={F7} />
          <rect x="16" y="40" width="66" height="44" rx="6" fill="none" stroke={MU} strokeDasharray="4 3" />
          <path d="M16 40l66 44M82 40l-66 44" stroke={CR2} />
          <rect x="16" y="94" width="66" height="7" rx="3.5" fill={CR2} />
          <rect x="16" y="106" width="48" height="7" rx="3.5" fill={CR2} />
          <rect x="16" y="124" width="66" height="22" rx="11" fill={i === 1 ? LI : 'none'} stroke={i === 1 ? 'none' : MU} strokeDasharray={i === 1 ? undefined : '4 3'} />
          <rect x="16" y="154" width="30" height="7" rx="3.5" fill={CR2} />
        </g>
      ))}
      <path d="M322 136h20" stroke={LI} strokeWidth="3" strokeLinecap="round" markerEnd="url(#rs-arrow)" />
      {/* decision chip */}
      <g transform="translate(240 270)">
        <g className="rs-anim-pop">
        <rect width="232" height="44" rx="22" fill={F6} />
        <circle cx="24" cy="22" r="12" fill={LI} />
        <path d="M18 22l4 4 8-8" stroke={F9} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="46" y="27" fontSize="14" fontFamily="DM Sans, sans-serif" fontWeight="700" fill={CR}>Decision: build version 1</text>
        </g>
      </g>
    </svg>
  )
}

/** Playbook, checklist and workflow: Knowledge Products & Systems. */
export function KnowledgeIllustration({ className, label }: Props) {
  return (
    <svg viewBox="0 0 480 340" className={className} {...a11y(label)}>
      <rect width="480" height="340" rx="24" fill={CR2} />
      <circle cx="440" cy="300" r="120" fill={F5} opacity=".18" />
      {/* stacked documents */}
      <g transform="translate(40 40)">
        <rect x="16" y="16" width="190" height="250" rx="10" fill={MU} opacity=".5" />
        <rect x="8" y="8" width="190" height="250" rx="10" fill="#fff" opacity=".8" />
        <rect width="190" height="250" rx="10" fill="#fff" stroke="#d6dccf" />
        <rect width="190" height="58" rx="10" fill={F7} />
        <rect y="40" width="190" height="18" fill={F7} />
        <text x="18" y="36" fontSize="17" fontFamily="DM Sans, sans-serif" fontWeight="700" fill={CR}>Team playbook</text>
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(18 ${80 + i * 40})`}>
            <rect width="20" height="20" rx="5" fill={i < 3 ? F6 : '#fff'} stroke={F6} />
            {i < 3 && <path className="rs-anim-draw" style={{ animationDelay: `${0.3 + i * 0.35}s` }} pathLength={1} d="M5 10l3.5 3.5L15 7" stroke={CR} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
            <rect x="32" y="3" width={[110, 90, 120, 80][i]} height="7" rx="3.5" fill={F9} opacity=".75" />
            <rect x="32" y="14" width={[80, 100, 60, 90][i]} height="5" rx="2.5" fill={CR2} />
          </g>
        ))}
      </g>
      {/* workflow */}
      <g transform="translate(270 56)">
        {['Request', 'Review', 'Approve', 'Deliver'].map((t, i) => (
          <g key={t} transform={`translate(0 ${i * 62})`}>
            <rect width="170" height="42" rx="12" fill={i === 3 ? F7 : '#fff'} stroke={F6} />
            <circle className={i === 3 ? 'rs-anim-pulse' : undefined} cx="22" cy="21" r="9" fill={i === 3 ? LI : F6} opacity={i === 3 ? 1 : 0.2} />
            <text x="42" y="26" fontSize="14" fontFamily="DM Sans, sans-serif" fontWeight="600" fill={i === 3 ? CR : F9}>{t}</text>
            {i < 3 && <path d="M85 44v16" stroke={F6} strokeWidth="2.5" strokeLinecap="round" />}
          </g>
        ))}
      </g>
    </svg>
  )
}

/** Small people-and-business scene for "Who we help". */
export function TeamIllustration({ className, label }: Props) {
  return (
    <svg viewBox="0 0 480 300" className={className} {...a11y(label)}>
      <rect width="480" height="300" rx="24" fill={F7} />
      <circle cx="380" cy="60" r="100" fill={F6} opacity=".6" />
      {/* table */}
      <rect x="60" y="200" width="360" height="16" rx="8" fill={F9} />
      {/* laptop */}
      <g transform="translate(180 120)">
        <rect width="120" height="80" rx="8" fill={CR} />
        <rect x="8" y="8" width="104" height="64" rx="4" fill={F9} />
        <rect x="18" y="20" width="50" height="7" rx="3.5" fill={LI} />
        <rect x="18" y="33" width="76" height="5" rx="2.5" fill={MU} />
        <rect x="18" y="44" width="60" height="5" rx="2.5" fill={MU} />
        <rect x="18" y="56" width="30" height="9" rx="4.5" fill={LI} />
      </g>
      {/* people */}
      {[[110, '#8d5a3b'], [370, '#5e3a24']].map(([x, skin], i) => (
        <g key={i} transform={`translate(${x} 96)`}>
          <circle cx="0" cy="0" r="24" fill={skin as string} />
          <path d={i === 0 ? 'M-24 -4c0-20 12-30 26-30s24 12 22 28c-6-10-16-14-26-12-10 2-16 8-22 14z' : 'M-22 -10c2-14 12-22 24-22 13 0 22 10 22 22-8-6-18-8-24-8-8 0-16 3-22 8z'} fill={F9} />
          <path d="M-42 104c0-40 18-66 42-66s42 26 42 66z" fill={i === 0 ? LI : CR} />
        </g>
      ))}
      {/* speech bubbles */}
      <g transform="translate(52 28)">
        <g className="rs-anim-float">
        <rect width="120" height="36" rx="12" fill={CR} />
        <rect x="14" y="11" width="76" height="6" rx="3" fill={F6} />
        <rect x="14" y="21" width="52" height="6" rx="3" fill={MU} />
        </g>
      </g>
      <g transform="translate(316 20)">
        <g className="rs-anim-float rs-anim-delay-2">
        <rect width="130" height="36" rx="12" fill={LI} />
        <rect x="14" y="11" width="90" height="6" rx="3" fill={F9} />
        <rect x="14" y="21" width="60" height="6" rx="3" fill={F7} />
        </g>
      </g>
    </svg>
  )
}

/* ---------- Small scenes for the "How we work" slides ---------- */

/** Investigate: magnifier over customer notes and a comparison of alternatives. */
export function InvestigateIllustration({ className, label }: Props) {
  return (
    <svg viewBox="0 0 480 300" className={className} {...a11y(label)}>
      <rect width="480" height="300" rx="24" fill={F7} />
      <circle cx="400" cy="250" r="110" fill={F6} opacity=".5" />
      {['Customer', 'Problem', 'Today'].map((t, i) => (
        <g key={t} transform={`translate(${36 + i * 140} 48)`}>
          <g className="rs-anim-in" style={{ animationDelay: `${i * 0.2}s` }}>
            <rect width="124" height="150" rx="12" fill={i === 1 ? LI : CR} />
            <text x="16" y="30" fontSize="15" fontFamily="DM Sans, sans-serif" fontWeight="700" fill={F9}>{t}</text>
            {[0, 1, 2, 3].map((j) => <rect key={j} x="16" y={48 + j * 20} width={[88, 70, 92, 54][j]} height="7" rx="3.5" fill={F9} opacity=".25" />)}
          </g>
        </g>
      ))}
      <g transform="translate(300 170)">
        <g className="rs-anim-float">
          <circle cx="40" cy="40" r="36" fill="none" stroke={CR} strokeWidth="10" />
          <circle cx="40" cy="40" r="30" fill={CR} opacity=".18" />
          <path d="M66 66l34 34" stroke={CR} strokeWidth="14" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  )
}

/** Shape: a simple plan board with priorities and an agreed success measure. */
export function ShapeIllustration({ className, label }: Props) {
  return (
    <svg viewBox="0 0 480 300" className={className} {...a11y(label)}>
      <rect width="480" height="300" rx="24" fill={CR2} />
      <circle cx="60" cy="40" r="100" fill={F5} opacity=".15" />
      <g transform="translate(36 40)">
        <rect width="408" height="200" rx="14" fill="#fff" stroke="#d6dccf" />
        {['Must have', 'Test first', 'Later'].map((t, i) => (
          <g key={t} transform={`translate(${16 + i * 132} 16)`}>
            <text x="4" y="16" fontSize="13" fontFamily="DM Sans, sans-serif" fontWeight="700" fill={F9}>{t}</text>
            {[0, 1, 2].slice(0, 3 - i).map((j) => (
              <g key={j} transform={`translate(0 ${30 + j * 46})`}>
                <g className="rs-anim-in" style={{ animationDelay: `${(i * 3 + j) * 0.12}s` }}>
                  <rect width="120" height="38" rx="8" fill={i === 0 ? F7 : i === 1 ? LI : CR2} />
                  <rect x="12" y="12" width={[80, 64, 72][j]} height="6" rx="3" fill={i === 0 ? CR : F9} opacity=".7" />
                  <rect x="12" y="22" width={[50, 60, 40][j]} height="5" rx="2.5" fill={i === 0 ? CR : F9} opacity=".35" />
                </g>
              </g>
            ))}
          </g>
        ))}
      </g>
      <g transform="translate(250 220)">
        <g className="rs-anim-pop">
          <rect width="190" height="44" rx="22" fill={F7} />
          <circle cx="24" cy="22" r="12" fill={LI} />
          <path d="M18 22l4 4 8-8" stroke={F9} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="46" y="27" fontSize="14" fontFamily="DM Sans, sans-serif" fontWeight="700" fill={CR}>Success agreed</text>
        </g>
      </g>
    </svg>
  )
}

/** Develop: a launched app on a phone with an early-usage chart. */
export function DevelopIllustration({ className, label }: Props) {
  return (
    <svg viewBox="0 0 480 300" className={className} {...a11y(label)}>
      <rect width="480" height="300" rx="24" fill={F9} />
      <circle cx="420" cy="40" r="100" fill={F7} />
      <g transform="translate(60 36)">
        <g className="rs-anim-float">
          <rect width="128" height="230" rx="20" fill={CR} />
          <rect x="10" y="16" width="108" height="198" rx="12" fill="#fff" />
          <rect x="22" y="30" width="60" height="9" rx="4.5" fill={F7} />
          <rect x="22" y="50" width="84" height="56" rx="8" fill={F7} />
          <circle cx="44" cy="72" r="8" fill={LI} />
          <rect x="22" y="118" width="84" height="7" rx="3.5" fill={CR2} />
          <rect x="22" y="132" width="60" height="7" rx="3.5" fill={CR2} />
          <rect x="22" y="162" width="84" height="26" rx="13" fill={LI} />
        </g>
      </g>
      <g transform="translate(220 64)">
        <rect width="220" height="170" rx="14" fill={F7} />
        <text x="18" y="32" fontSize="14" fontFamily="DM Sans, sans-serif" fontWeight="700" fill={CR}>Early usage</text>
        {[40, 58, 50, 78, 96].map((h, i) => (
          <rect key={i} className="rs-anim-grow" style={{ animationDelay: `${i * 0.12}s` }} x={22 + i * 38} y={150 - h} width="24" height={h} rx="5" fill={i === 4 ? LI : F5} />
        ))}
      </g>
    </svg>
  )
}

/** Picture for an article card, chosen by category. Decorative. */
export function categoryIllustration(category: string | null | undefined, className: string) {
  const c = (category || '').toLowerCase()
  if (c.includes('launch')) return <LaunchIllustration className={className} />
  if (c.includes('knowledge')) return <KnowledgeIllustration className={className} />
  if (c.includes('product')) return <DevelopIllustration className={className} />
  if (c.includes('research')) return <InvestigateIllustration className={className} />
  return <ShapeIllustration className={className} />
}
