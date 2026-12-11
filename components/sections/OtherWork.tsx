const items = [
  {
    title: 'Gig Society',
    description:
      'President and co-founder of Gig Society at UoL, a society dedicated to live music appreciation and gig culture. Organising events, growing a student community, and managing committee operations.',
    tags: ['Leadership', 'Event Management', 'Community Building'],
  },
  {
    title: 'LLM Debate Workshop',
    description:
      'Joint collaboration on an AI debate workshop at the University of Liverpool, exploring how large language models reason, form arguments, and respond to opposing viewpoints.',
    tags: ['AI Research', 'LLMs', 'Claude API', 'Workshop'],
  },
]

export default function OtherWork() {
  return (
    <section id="more" className="px-6 py-20 border-t border-line scroll-mt-16">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display font-extrabold tracking-[-0.025em] text-3xl md:text-4xl mb-8">
          Also
        </h2>
        <div className="grid md:grid-cols-2 gap-px bg-line border border-line rounded-xl overflow-hidden">
          {items.map((item) => (
            <article key={item.title} className="bg-surface p-6">
              <h3 className="font-display font-bold text-xl mb-2">{item.title}</h3>
              <p className="text-[15px] leading-relaxed mb-4">{item.description}</p>
              <ul className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <li
                    key={tag}
                    className="font-mono text-xs border border-line rounded-full px-3 py-1"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
