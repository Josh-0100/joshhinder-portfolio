const outside = [
  {
    title: 'Outside the degree',
    body: "President of my university's music society, where I run socials and events.",
  },
  {
    title: 'Building a community',
    body: 'Setting up a society for student founders, with talks from people running startups.',
  },
  {
    title: 'Teaching',
    body: 'I tutor BTEC ICT students privately.',
  },
]

export default function HowIBuild() {
  return (
    <section id="how" className="px-6 py-20 border-t border-line scroll-mt-16">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display font-extrabold tracking-[-0.025em] text-3xl md:text-4xl">
          How I build
        </h2>
        <div className="mt-7 grid md:grid-cols-[5fr_4fr] gap-x-16 gap-y-10">
          <div className="space-y-4 leading-relaxed max-w-[60ch]">
            <p>
              I build with AI coding agents. My part is deciding what to build, designing the data
              model and architecture, setting the rules the agent works within, and checking the
              result with real users.
            </p>
            <p>
              I can explain how each system on this page works and why it is built that way.
              Alongside this I am strengthening my unaided coding, in Python, data structures and
              algorithms.
            </p>
          </div>
          <ul className="grid gap-4 content-start">
            {outside.map((o) => (
              <li key={o.title} className="pl-4 border-l-[3px] border-accent">
                <span className="block font-display font-bold">{o.title}</span>
                <span className="text-muted text-[15px]">{o.body}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
