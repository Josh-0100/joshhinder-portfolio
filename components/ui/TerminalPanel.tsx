import type { CSSProperties } from 'react'

type Line = { text: string; tone: 'prompt' | 'station' | 'pass' | 'landed' }

const run: Line[] = [
  { text: 'factory run', tone: 'prompt' },
  { text: 'codebase', tone: 'station' },
  { text: 'rules 0.1s', tone: 'pass' },
  { text: 'static', tone: 'station' },
  { text: 'syntax 1.2s', tone: 'pass' },
  { text: 'tests 3.9s', tone: 'pass' },
  { text: 'runtime', tone: 'station' },
  { text: 'formal', tone: 'station' },
  { text: 'lock prevents lost edits (3 people) 0.1s', tone: 'pass' },
  { text: 'statechart with the lock (2 people) 0.1s', tone: 'pass' },
  { text: 'checker finds the bug without it 0.1s', tone: 'pass' },
  { text: 'dashboard smoke 1.4s', tone: 'pass' },
  { text: 'sweep', tone: 'station' },
  { text: 'comment budget 0.1s', tone: 'pass' },
  { text: 'Landed in 6.8s', tone: 'landed' },
]

function TerminalLine({ line }: { line: Line }) {
  switch (line.tone) {
    case 'prompt':
      return (
        <>
          <span className="text-cyan-400">$</span> {line.text}
        </>
      )
    case 'station':
      return (
        <>
          <span className="text-neutral-400">→</span> {line.text}
        </>
      )
    case 'pass':
      return (
        <span className="block pl-4">
          <span className="text-cyan-400">pass</span> <span className="text-neutral-300">{line.text}</span>
        </span>
      )
    case 'landed':
      return <span className="mt-3 block font-semibold text-cyan-300">{line.text}</span>
  }
}

export default function TerminalPanel() {
  return (
    <figure className="parallax-sm">
      <div className="relative overflow-clip rounded-xl border border-neutral-800 bg-neutral-950 shadow-[0_30px_60px_-24px_rgb(0_0_0/0.55)]">
        <div aria-hidden className="backdrop-orb absolute -right-24 -top-24 size-72 rounded-full" />
        <div className="flex items-center gap-2 border-b border-neutral-800 px-4 py-3">
          <span aria-hidden className="size-2.5 rounded-full bg-neutral-700" />
          <span aria-hidden className="size-2.5 rounded-full bg-neutral-700" />
          <span aria-hidden className="size-2.5 rounded-full bg-neutral-700" />
          <span className="ml-3 font-mono text-xs text-neutral-400">factory run</span>
        </div>
        <pre className="relative whitespace-pre-wrap px-5 py-5 font-mono text-xs leading-6 text-neutral-200 md:text-sm">
          {run.map((line, i) => (
            <span key={line.text} className="terminal-line block" style={{ '--line': i } as CSSProperties}>
              <TerminalLine line={line} />
            </span>
          ))}
          <span className="terminal-line block" style={{ '--line': run.length } as CSSProperties}>
            <span className="text-cyan-400">$</span>{' '}
            <span aria-hidden className="cursor inline-block h-4 w-2 translate-y-0.5 bg-cyan-400" />
          </span>
        </pre>
      </div>
      <figcaption className="kicker mt-4 flex flex-wrap justify-between gap-x-4 gap-y-1 text-[11px] text-neutral-700 dark:text-neutral-400">
        <span>
          Fig. 01 <span aria-hidden>/</span> A real run
        </span>
        <span>The factory checking itself</span>
      </figcaption>
    </figure>
  )
}
