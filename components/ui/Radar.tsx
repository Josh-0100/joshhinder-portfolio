const rings = [40, 80, 120, 160]

export default function Radar() {
  return (
    <svg
      aria-hidden
      viewBox="-170 -170 340 340"
      className="parallax-md pointer-events-none absolute -right-16 top-1/2 hidden size-[26rem] -translate-y-1/2 text-cyan-700/25 dark:text-cyan-400/20 md:block"
    >
      <defs>
        <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="rgb(6 182 212)" stopOpacity="0" />
          <stop offset="1" stopColor="rgb(6 182 212)" stopOpacity="0.28" />
        </linearGradient>
      </defs>
      {rings.map((r) => (
        <circle key={r} r={r} fill="none" stroke="currentColor" />
      ))}
      <line x1="-165" x2="165" stroke="currentColor" />
      <line y1="-165" y2="165" stroke="currentColor" />
      <g className="radar-sweep">
        <path d="M0 0 L160 0 A160 160 0 0 0 113 -113 Z" fill="url(#sweep)" />
      </g>
      <circle cx="52" cy="-30" r="5" className="fill-cyan-500" />
      <circle cx="52" cy="-30" r="12" fill="none" className="stroke-cyan-500/50" />
    </svg>
  )
}
