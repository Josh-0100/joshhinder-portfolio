import Link from 'next/link'

const stack = [
  'React Native',
  'Expo',
  'Supabase (Postgres, row-level security, Realtime)',
  'Node and Express',
  'Vercel',
]

const hardParts = [
  {
    kicker: 'security',
    title: "Keeping each society's data separate",
    body: 'Every society shares one database, so access is enforced in the database itself: row-level security policies across a schema of about 29 tables decide who can read and write each row.',
  },
  {
    kicker: 'realtime',
    title: 'Group chat that stays moderated',
    body: 'Realtime events act as a doorbell. They tell the app something changed, and the app then fetches through the API, where a moderation pipeline built for Online Safety Act duties sits.',
  },
  {
    kicker: 'reliability',
    title: 'Sessions that survive a real phone',
    body: "A chunking adapter keeps login sessions inside the device's secure storage limits, and one central request wrapper recovers when a request fails or a session expires.",
  },
  {
    kicker: 'scope',
    title: 'Cutting a feature I had already built',
    body: 'I built ticket payments with Stripe Connect and Apple Pay, then removed them. I decided to keep Geniva free and simple so the core features were reliable at launch.',
  },
  {
    kicker: 'compliance',
    title: 'Doing the unglamorous work',
    body: 'A UK GDPR privacy policy and terms of service, ICO registration, and Online Safety Act documentation, all completed before launch.',
  },
  {
    kicker: 'review',
    title: 'Auditing my own system',
    body: 'I wrote a systems design audit of the whole app, used it to harden the launch, and can walk through any part of the architecture.',
  },
]

type LogEntry = { date: string; title: string; detail?: string; tone?: 'bad' | 'good' }

const shipLog: LogEntry[] = [
  { date: '2025', title: 'Started as a web app', detail: 'First version built with Next.js and Supabase.' },
  { date: '2025 to 2026', title: 'Rebuilt as a mobile app', detail: 'Moved to React Native and Expo.' },
  { date: '9 Sep 2026', title: 'Build 18 submitted to the App Store' },
  {
    date: '17 Sep 2026',
    title: 'Rejected by App Review',
    detail:
      'Three guidelines: notification consent (4.5.4), login required too early (5.1.1) and age rating (2.3.6).',
    tone: 'bad',
  },
  { date: 'Sep 2026', title: 'Reworked and resubmitted', detail: 'Addressed each point and sent a new build.' },
  {
    date: 'Oct 2026',
    title: 'Approved and live',
    detail: 'Since then: 50+ active users across 5+ societies.',
    tone: 'good',
  },
]

const dotTone = {
  bad: 'bg-warn border-warn',
  good: 'bg-ok border-ok',
  none: 'bg-surface border-muted',
}

const titleTone = {
  bad: 'text-warn',
  good: 'text-ok',
  none: '',
}

export default function Geniva() {
  return (
    <section id="geniva" className="px-6 py-20 border-t border-line scroll-mt-16">
      <div className="max-w-5xl mx-auto">
        <p className="font-mono text-[13px] text-muted mb-3">
          Case study 01 / founder and sole operator
        </p>
        <h2 className="font-display font-extrabold tracking-[-0.025em] leading-[1.05] text-[clamp(1.9rem,4.4vw,3rem)]">
          Geniva: one app for university societies
        </h2>
        <p className="mt-4 text-lg leading-relaxed max-w-[60ch]">
          Geniva puts a society&apos;s events and group chat in one free mobile app. My own music
          society, Gig Society, was the pilot.
        </p>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technology used">
          {stack.map((s) => (
            <li
              key={s}
              className="font-mono text-xs border border-line bg-surface rounded-full px-3 py-1"
            >
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-12 grid md:grid-cols-2 gap-x-14 gap-y-10">
          <div>
            <h3 className="font-display font-bold text-xl mb-2">The problem</h3>
            <p className="leading-relaxed max-w-[60ch]">
              University societies communicated across a dozen different channels. New members
              missed events, committee handovers lost knowledge, and there was no single place to
              see what was happening on campus.
            </p>
          </div>
          <div>
            <h3 className="font-display font-bold text-xl mb-2">Where it stands</h3>
            <p className="leading-relaxed max-w-[60ch]">
              Live on the App Store since October 2026, with 50+ active users across 5+ societies.
              I have paused active development. It did its job as the place I learned to take a
              product all the way to launch.
            </p>
          </div>
        </div>

        <h3 className="font-display font-bold text-2xl mt-16 mb-5">The hard parts</h3>
        <div className="grid md:grid-cols-2 gap-px bg-line border border-line rounded-xl overflow-hidden">
          {hardParts.map((h) => (
            <article key={h.kicker} className="bg-surface p-6">
              <span className="font-mono text-[13px] text-accent block mb-2">{h.kicker}</span>
              <h4 className="font-display font-bold text-lg mb-2">{h.title}</h4>
              <p className="text-[15px] leading-relaxed">{h.body}</p>
            </article>
          ))}
        </div>

        <h3 className="font-display font-bold text-2xl mt-16 mb-5">Ship log</h3>
        <ol className="border border-line rounded-xl bg-surface px-6 py-3">
          {shipLog.map((entry) => {
            const tone = entry.tone ?? 'none'
            return (
              <li
                key={entry.date + entry.title}
                className="grid grid-cols-[1.25rem_minmax(0,1fr)] sm:grid-cols-[8rem_1.25rem_minmax(0,1fr)] gap-x-4 py-3"
              >
                <span className="font-mono text-[13px] text-muted tabular-nums pt-0.5 col-start-2 sm:col-start-1 row-start-1">
                  {entry.date}
                </span>
                <span
                  className={`w-3 h-3 rounded-full border-2 mt-1.5 col-start-1 sm:col-start-2 row-start-1 ${dotTone[tone]}`}
                  aria-hidden="true"
                />
                <div className="col-start-2 sm:col-start-3 sm:row-start-1">
                  <p className={`font-semibold ${titleTone[tone]}`}>{entry.title}</p>
                  {entry.detail && <p className="text-muted text-[15px]">{entry.detail}</p>}
                </div>
              </li>
            )
          })}
        </ol>

        <p className="mt-8">
          <Link
            href="/projects/geniva"
            className="text-accent font-medium underline underline-offset-4"
          >
            Read the full Geniva write-up
          </Link>
        </p>
      </div>
    </section>
  )
}
