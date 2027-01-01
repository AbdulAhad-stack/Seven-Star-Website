/** A gas burner drawn in SVG: no image download, sharp on every screen. */
export function Stove() {
  return (
    <svg viewBox="0 0 400 130" aria-hidden="true" className="relative -mt-9 w-full max-w-[22rem] md:-mt-14">
      {/* pan supports */}
      <path d="M48 52V22q0-8 10-6l62 18M352 52V22q0-8-10-6l-62 18" fill="none" stroke="#d4af37" strokeWidth="7" strokeLinecap="round" />
      {/* burner ring and flame ports */}
      <ellipse cx="200" cy="40" rx="104" ry="15" fill="#17130a" stroke="#d4af37" strokeWidth="4" />
      <ellipse cx="200" cy="37" rx="72" ry="8" fill="#000" stroke="#8a6d1d" strokeWidth="3" />
      <path d="M122 41h6M144 47h6M170 50h6M197 51h6M224 50h6M250 47h6M272 41h6" stroke="#f3d98b" strokeWidth="4" strokeLinecap="round" />
      {/* body, knobs and feet */}
      <rect x="20" y="56" width="360" height="58" rx="14" fill="#0c0a05" stroke="#d4af37" strokeWidth="3" />
      <path d="M36 66h328" stroke="#f3d98b" strokeOpacity=".35" strokeWidth="2" />
      {[120, 280].map((x) => (
        <g key={x}>
          <circle cx={x} cy="89" r="14" fill="#1c1708" stroke="#d4af37" strokeWidth="3" />
          <path d={`M${x} 89V78`} stroke="#f3d98b" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      <path d="M52 115v10M348 115v10" stroke="#d4af37" strokeWidth="12" strokeLinecap="round" />
    </svg>
  );
}
