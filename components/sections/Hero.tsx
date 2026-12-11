const facts = [
  { value: '1', label: 'app live on the App Store' },
  { value: '50+', label: 'active users on Geniva' },
  { value: '5+', label: 'university societies using it' },
  { value: '1', label: 'CRM built for a university team' },
]

export default function Hero() {
  return (
    <section id="hero" className="px-6 pt-32 pb-20">
      <div className="max-w-5xl mx-auto">
        <div className="font-mono text-[13px] text-muted flex flex-wrap gap-x-4 gap-y-1 mb-6">
          <span>Computer Science with Software Development, University of Liverpool</span>
          <span>
            <span className="text-ok font-medium">Open to:</span> summer 2027 internship, or a
            12-month placement from September 2027
          </span>
        </div>

        <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[0.98] text-[clamp(2.5rem,7.2vw,5.25rem)] max-w-[13ch]">
          I build software and get it <span className="text-accent">into people&apos;s hands.</span>
        </h1>

        <p className="mt-7 text-lg md:text-xl leading-relaxed max-w-[56ch]">
          I&apos;m a second-year student. I took an app from an idea to the App Store, and I built
          a CRM for a team at my university.
        </p>

        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href="#geniva"
            className="px-6 py-3 bg-accent text-bg font-medium rounded-full text-sm hover:opacity-90 transition-opacity"
          >
            See the work
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-line hover:border-accent font-medium rounded-full text-sm transition-colors"
          >
            Get in touch
          </a>
        </div>

        <ul className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-px bg-line border border-line rounded-xl overflow-hidden">
          {facts.map((f) => (
            <li key={f.label} className="bg-surface px-5 py-4">
              <span className="block font-display font-bold text-3xl leading-tight tabular-nums">
                {f.value}
              </span>
              <span className="block text-muted text-sm leading-snug mt-1">{f.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
