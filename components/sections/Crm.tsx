const blocks = [
  {
    title: 'Finding the real brief',
    body: 'The team knew the spreadsheets were holding them back but had not settled on what should replace them. Over a series of meetings we narrowed a broad idea down to one first phase: employer relationship management for staff.',
  },
  {
    title: 'What I built',
    body: "A dashboard that imports the team's existing spreadsheets and shows who met which employer, how and when, with reminders to follow up. Staff can edit and add records there, so the spreadsheets are no longer needed.",
  },
  {
    title: 'Where it stands',
    body: 'Phase one is built and ready to demo. Rollout is with the team to decide.',
  },
]

export default function Crm() {
  return (
    <section id="crm" className="px-6 py-20 border-t border-line scroll-mt-16">
      <div className="max-w-5xl mx-auto">
        <p className="font-mono text-[13px] text-muted mb-3">
          Case study 02 / built with a course mate
        </p>
        <h2 className="font-display font-extrabold tracking-[-0.025em] leading-[1.05] text-[clamp(1.9rem,4.4vw,3rem)] max-w-[20ch]">
          An employer CRM for a university careers team
        </h2>
        <p className="mt-4 text-lg leading-relaxed max-w-[60ch]">
          The University of Liverpool&apos;s Employer Connections Team tracked employers, contacts
          and meeting history in Excel spreadsheets. We built a tool to replace them.
        </p>

        <div className="mt-12 grid md:grid-cols-2 gap-x-14 gap-y-10">
          {blocks.map((b) => (
            <div key={b.title}>
              <h3 className="font-display font-bold text-xl mb-2">{b.title}</h3>
              <p className="leading-relaxed max-w-[60ch]">{b.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
