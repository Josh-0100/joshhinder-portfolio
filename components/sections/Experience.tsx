const experiences = [
  {
    role: 'Team Member',
    company: "Nando's",
    period: '2025 – Present',
    description:
      "Front-of-house service in a high-volume restaurant, developing strong customer service, communication, and teamwork skills under pressure.",
  },
  {
    role: 'Sales Assistant',
    company: 'Music Store',
    period: '2023 – 2025',
    description:
      'Assisted customers in selecting instruments and music equipment, providing product knowledge and personalised advice in a specialist retail environment.',
  },
]

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-20 border-t border-line scroll-mt-16">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display font-extrabold tracking-[-0.025em] text-3xl md:text-4xl mb-8">
          Work history
        </h2>

        <ol className="border border-line rounded-xl bg-surface px-6 py-3 max-w-3xl">
          {experiences.map((exp) => (
            <li
              key={exp.company}
              className="grid sm:grid-cols-[9rem_minmax(0,1fr)] gap-x-4 gap-y-1 py-3"
            >
              <span className="font-mono text-[13px] text-muted tabular-nums pt-0.5">
                {exp.period}
              </span>
              <div>
                <h3 className="font-semibold">
                  {exp.role}, {exp.company}
                </h3>
                <p className="text-muted text-[15px] leading-relaxed mt-1">{exp.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
