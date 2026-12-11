const groups = [
  { label: 'Languages', items: ['Python', 'Java', 'HTML/CSS', 'Haskell'] },
  { label: 'Tools', items: ['Git', 'Supabase', 'PostgreSQL', 'Vercel', 'VS Code'] },
  { label: 'Product', items: ['Claude API', 'Figma'] },
  {
    label: 'Modules',
    items: [
      'Advanced AI',
      'App Development',
      'Computer Based Trading in Financial Markets',
      'Object-Oriented Programming',
      'Data Structures & Algorithms',
      'Software Development Tools',
    ],
  },
]

export default function Toolkit() {
  return (
    <section id="toolkit" className="px-6 py-20 border-t border-line scroll-mt-16">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display font-extrabold tracking-[-0.025em] text-3xl md:text-4xl mb-8">
          What I work with
        </h2>
        <dl className="space-y-5 max-w-3xl">
          {groups.map((g) => (
            <div key={g.label} className="flex flex-col sm:flex-row sm:items-start gap-3">
              <dt className="font-mono text-[13px] text-muted w-28 shrink-0 pt-1.5">{g.label}</dt>
              <dd className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-xs border border-line bg-surface rounded-full px-3 py-1.5"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
