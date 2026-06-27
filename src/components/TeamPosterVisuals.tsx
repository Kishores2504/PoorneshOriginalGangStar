type PosterVisualProps = { className?: string };

/* ── Founder — bold P initial with rings ── */
export function PosterVisualFounder({ className = "poster-svg-art" }: PosterVisualProps) {
  return (
    <svg viewBox="0 0 300 420" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Outer glow ring */}
      <circle cx="150" cy="200" r="110" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      <circle cx="150" cy="200" r="80"  stroke="rgba(255,255,255,0.1)"  strokeWidth="1" strokeDasharray="6 8" />
      {/* Center circle */}
      <circle cx="150" cy="200" r="52" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
      {/* P letter */}
      <text x="134" y="220" fill="rgba(255,255,255,0.9)" fontSize="52" fontFamily="serif" fontWeight="700">P</text>
      {/* Crown dots */}
      <circle cx="110" cy="118" r="4" fill="rgba(255,255,255,0.4)" />
      <circle cx="150" cy="106" r="5" fill="rgba(255,255,255,0.6)" />
      <circle cx="190" cy="118" r="4" fill="rgba(255,255,255,0.4)" />
      {/* Star sparkles */}
      <path d="M68 160 L72 168 L80 160 L72 152 Z" fill="rgba(255,255,255,0.3)" />
      <path d="M220 130 L224 138 L232 130 L224 122 Z" fill="rgba(255,255,255,0.25)" />
      <path d="M240 260 L243 267 L250 260 L243 253 Z" fill="rgba(255,140,0,0.5)" />
    </svg>
  );
}

/* ── SEO — search + chart ── */
export function PosterVisualSeo({ className = "poster-svg-art" }: PosterVisualProps) {
  return (
    <svg viewBox="0 0 200 260" fill="none" className={className}>
      {/* Search circle */}
      <circle cx="90" cy="90" r="42" stroke="rgba(0,200,255,0.5)" strokeWidth="2.5" />
      <circle cx="90" cy="90" r="28" stroke="rgba(0,200,255,0.3)" strokeWidth="1.5" />
      {/* Magnifier handle */}
      <line x1="122" y1="122" x2="150" y2="150" stroke="rgba(0,200,255,0.8)" strokeWidth="5" strokeLinecap="round" />
      {/* Search lines inside */}
      <line x1="76" y1="86" x2="104" y2="86" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeLinecap="round" />
      <line x1="76" y1="94" x2="96"  y2="94" stroke="rgba(255,255,255,0.2)"  strokeWidth="2" strokeLinecap="round" />
      {/* Rank bars */}
      <rect className="poster-rank-bar"       x="20"  y="188" width="22" height="50" rx="4" fill="rgba(0,200,255,0.7)" />
      <rect className="poster-rank-bar poster-rank-bar--2" x="50"  y="200" width="22" height="38" rx="4" fill="rgba(0,200,255,0.45)" />
      <rect className="poster-rank-bar poster-rank-bar--3" x="80"  y="210" width="22" height="28" rx="4" fill="rgba(0,200,255,0.25)" />
      {/* Trend arrow */}
      <path className="poster-trend-line" d="M118 225 L160 180" stroke="rgba(255,140,0,0.8)" strokeWidth="2.5" strokeLinecap="round" />
      <circle className="poster-trend-dot" cx="160" cy="180" r="5" fill="rgba(255,140,0,1)" />
      <text x="22" y="183" fill="rgba(255,255,255,0.6)" fontSize="9" fontFamily="monospace">#1</text>
    </svg>
  );
}

/* ── Design — layers + pen tool ── */
export function PosterVisualDesign({ className = "poster-svg-art" }: PosterVisualProps) {
  return (
    <svg viewBox="0 0 200 260" fill="none" className={className}>
      {/* Layer 1 */}
      <rect x="30" y="60"  width="140" height="90" rx="10" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
      {/* Layer 2 offset */}
      <rect x="40" y="72"  width="120" height="70" rx="8"  fill="rgba(255,140,0,0.08)"   stroke="rgba(255,140,0,0.35)"   strokeWidth="1" />
      {/* Inner wireframe */}
      <rect x="54" y="84"  width="48" height="32" rx="4"  fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
      <rect x="110" y="84" width="38" height="14" rx="3"  fill="rgba(255,255,255,0.08)" />
      <rect x="110" y="104" width="26" height="8"  rx="3" fill="rgba(255,255,255,0.05)" />
      {/* Accent dot */}
      <circle cx="158" cy="58" r="10" fill="rgba(255,140,0,0.6)" />
      {/* Pen tool */}
      <path className="poster-design-pen"
        d="M30 190 L52 168 L62 178 L40 200 Z"
        fill="rgba(255,140,0,0.45)" stroke="rgba(255,140,0,0.8)" strokeWidth="1.5" />
      <circle cx="62" cy="178" r="4" fill="rgba(255,140,0,1)" />
      {/* Guide lines */}
      <line x1="70" y1="190" x2="160" y2="190" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="70" y1="210" x2="140" y2="210" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 4" />
    </svg>
  );
}

/* ── Content — document + cursor ── */
export function PosterVisualContent({ className = "poster-svg-art" }: PosterVisualProps) {
  return (
    <svg viewBox="0 0 200 260" fill="none" className={className}>
      {/* Document */}
      <rect x="36" y="36" width="128" height="166" rx="10" fill="rgba(255,255,255,0.05)" stroke="rgba(255,179,71,0.35)" strokeWidth="1.5" />
      {/* Fold corner */}
      <path d="M130 36 L164 70 L130 70 Z" fill="rgba(255,179,71,0.15)" stroke="rgba(255,179,71,0.3)" strokeWidth="1" />
      {/* Title bar */}
      <rect x="52" y="56" width="64" height="8" rx="4" fill="rgba(255,179,71,0.55)" />
      {/* Text lines */}
      <rect className="poster-type-line"       x="52" y="76"  width="96" height="5" rx="2.5" fill="rgba(255,255,255,0.18)" />
      <rect className="poster-type-line poster-type-line--2" x="52" y="90"  width="80" height="5" rx="2.5" fill="rgba(255,255,255,0.13)" />
      <rect className="poster-type-line poster-type-line--3" x="52" y="104" width="88" height="5" rx="2.5" fill="rgba(255,255,255,0.1)"  />
      <rect className="poster-type-line poster-type-line--4" x="52" y="118" width="60" height="5" rx="2.5" fill="rgba(255,255,255,0.07)" />
      {/* CTA button */}
      <rect x="52" y="140" width="64" height="22" rx="6" fill="rgba(255,94,20,0.35)" stroke="rgba(255,94,20,0.6)" strokeWidth="1" />
      <text x="64" y="156" fill="rgba(255,255,255,0.85)" fontSize="9" fontFamily="monospace" fontWeight="600">CTA →</text>
      {/* Blinking cursor */}
      <line className="poster-cursor" x1="128" y1="118" x2="128" y2="130" stroke="rgba(255,179,71,0.9)" strokeWidth="2" strokeLinecap="round" />
      {/* Pencil */}
      <path className="poster-content-pen"
        d="M138 185 L162 161 L170 169 L146 193 Z"
        fill="rgba(255,179,71,0.5)" stroke="rgba(255,179,71,0.85)" strokeWidth="1.5" />
    </svg>
  );
}

/* ── Video — player + film frames ── */
export function PosterVisualVideo({ className = "poster-svg-art" }: PosterVisualProps) {
  return (
    <svg viewBox="0 0 200 260" fill="none" className={className}>
      {/* Player screen */}
      <rect x="20" y="48" width="160" height="108" rx="10" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
      {/* Progress bar */}
      <rect x="20" y="148" width="160" height="8" rx="4" fill="rgba(255,255,255,0.08)" />
      <rect x="20" y="148" width="90"  height="8" rx="4" fill="rgba(255,94,20,0.7)" />
      <circle cx="110" cy="152" r="6" fill="rgba(255,94,20,1)" />
      {/* Play button circle */}
      <circle className="poster-play-pulse" cx="100" cy="100" r="32" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="22" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
      {/* Play triangle */}
      <polygon className="poster-play-icon" points="91,88 91,112 118,100" fill="rgba(255,255,255,0.75)" />
      {/* Film strip */}
      <rect className="poster-film-frame"       x="20"  y="186" width="30" height="38" rx="4" fill="rgba(255,94,20,0.2)"  stroke="rgba(255,94,20,0.4)"  strokeWidth="1" />
      <rect className="poster-film-frame poster-film-frame--2" x="57"  y="186" width="30" height="38" rx="4" fill="rgba(255,140,0,0.2)" stroke="rgba(255,140,0,0.4)" strokeWidth="1" />
      <rect className="poster-film-frame poster-film-frame--3" x="94"  y="186" width="30" height="38" rx="4" fill="rgba(255,94,20,0.15)" stroke="rgba(255,94,20,0.3)"  strokeWidth="1" />
      <rect className="poster-film-frame poster-film-frame--4" x="131" y="186" width="30" height="38" rx="4" fill="rgba(255,140,0,0.15)" stroke="rgba(255,140,0,0.3)" strokeWidth="1" />
    </svg>
  );
}

/* ── Ads — phone + target + ROAS ── */
export function PosterVisualAds({ className = "poster-svg-art" }: PosterVisualProps) {
  return (
    <svg viewBox="0 0 200 260" fill="none" className={className}>
      {/* Phone */}
      <rect x="52" y="28" width="96" height="164" rx="14" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
      {/* Notch */}
      <rect x="82" y="34" width="36" height="8" rx="4" fill="rgba(255,255,255,0.12)" />
      {/* Ad card */}
      <rect x="62" y="54" width="76" height="58" rx="6" fill="rgba(255,94,20,0.15)" stroke="rgba(255,94,20,0.35)" strokeWidth="1" />
      {/* Sponsored label */}
      <rect x="62" y="54" width="48" height="12" rx="3" fill="rgba(255,94,20,0.4)" />
      <text x="66" y="64" fill="rgba(255,255,255,0.8)" fontSize="7" fontFamily="monospace">Sponsored</text>
      {/* Ad + button */}
      <circle className="poster-ads-target" cx="100" cy="90" r="16" stroke="rgba(255,140,0,0.6)" strokeWidth="2" fill="none" />
      <circle cx="100" cy="90" r="8" stroke="rgba(255,140,0,0.4)" strokeWidth="1.5" fill="none" />
      <circle className="poster-ads-dot" cx="100" cy="90" r="3" fill="rgba(255,140,0,1)" />
      {/* Shop button */}
      <rect x="62" y="120" width="76" height="20" rx="5" fill="rgba(255,94,20,0.5)" />
      <text x="75" y="134" fill="rgba(255,255,255,0.9)" fontSize="8" fontFamily="monospace" fontWeight="700">Shop Now</text>
      {/* Text lines */}
      <rect x="62" y="148" width="60" height="5" rx="2.5" fill="rgba(255,255,255,0.12)" />
      <rect x="62" y="160" width="44" height="4" rx="2"   fill="rgba(255,255,255,0.07)" />
      {/* ROAS badge */}
      <rect x="24" y="200" width="74" height="30" rx="7" fill="rgba(0,204,136,0.12)" stroke="rgba(0,204,136,0.4)" strokeWidth="1.5" />
      <text x="32" y="220" fill="rgba(0,204,136,0.9)" fontSize="11" fontFamily="monospace" fontWeight="700">4.2× ROAS</text>
      {/* Arrow */}
      <path className="poster-ads-arrow" d="M112 215 L136 215" stroke="rgba(255,140,0,0.8)" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M130 209 L136 215 L130 221" stroke="rgba(255,140,0,0.8)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

/* ── Analytics — bar chart + trend ── */
export function PosterVisualAnalytics({ className = "poster-svg-art" }: PosterVisualProps) {
  return (
    <svg viewBox="0 0 200 260" fill="none" className={className}>
      {/* Chart background panel */}
      <rect x="20" y="36" width="160" height="140" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
      {/* Grid lines */}
      <line x1="30" y1="80"  x2="170" y2="80"  stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
      <line x1="30" y1="110" x2="170" y2="110" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
      <line x1="30" y1="140" x2="170" y2="140" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
      {/* Bars */}
      <rect className="poster-analytics-bar"       x="34"  y="105" width="24" height="65" rx="4" fill="rgba(255,255,255,0.2)" />
      <rect className="poster-analytics-bar poster-analytics-bar--2" x="66"  y="78"  width="24" height="92" rx="4" fill="rgba(255,94,20,0.75)" />
      <rect className="poster-analytics-bar poster-analytics-bar--3" x="98"  y="90"  width="24" height="80" rx="4" fill="rgba(255,255,255,0.2)" />
      <rect x="130" y="60"  width="24" height="110" rx="4" fill="rgba(255,140,0,0.7)" />
      {/* Trend line */}
      <path className="poster-analytics-line"
        d="M46 125 L78 97 L110 108 L142 68"
        stroke="rgba(255,94,20,0.7)" strokeWidth="2.5" fill="none"
        strokeLinecap="round" strokeDasharray="5 4" />
      {/* KPI badge */}
      <rect x="28" y="196" width="70" height="26" rx="7" fill="rgba(0,204,136,0.1)" stroke="rgba(0,204,136,0.35)" strokeWidth="1.5" />
      <text x="36" y="213" fill="rgba(0,204,136,0.85)" fontSize="9" fontFamily="monospace" fontWeight="700">KPI +24%</text>
      {/* Data point */}
      <circle cx="142" cy="68" r="5" fill="rgba(255,140,0,1)" />
    </svg>
  );
}

export const POSTER_GRADIENTS = {
  founder:   "linear-gradient(155deg, #2a0d00 0%, #FF5E14 55%, #FF8C00 100%)",
  seo:       "linear-gradient(145deg, #001828 0%, #002d4a 45%, #004d70 100%)",
  design:    "linear-gradient(145deg, #0e1520 0%, #1a2535 50%, #253548 100%)",
  content:   "linear-gradient(145deg, #1e0e00 0%, #3d2000 50%, #5c3200 100%)",
  video:     "linear-gradient(145deg, #150600 0%, #351800 55%, #4f2500 100%)",
  ads:       "linear-gradient(145deg, #15002a 0%, #320060 45%, #FF5E14 130%)",
  analytics: "linear-gradient(145deg, #001510 0%, #002a20 55%, #003d30 100%)",
} as const;
