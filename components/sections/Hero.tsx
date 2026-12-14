import ButtonLink from '@/components/ui/ButtonLink'
import ParallaxBackdrop from '@/components/ui/ParallaxBackdrop'
import { WithPlaceholders } from '@/components/ui/Placeholder'
import TerminalPanel from '@/components/ui/TerminalPanel'
import { hero } from '@/content/site'

export default function Hero() {
  return (
    <section id="hero" className="relative isolate overflow-clip">
      <ParallaxBackdrop />
      <div className="mx-auto grid grid-cols-1 max-w-6xl items-center gap-14 px-6 py-20 md:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="flex flex-col">
          <p className="kicker flex items-center gap-2.5 text-cyan-800 dark:text-cyan-400">
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-cyan-500 ring-4 ring-cyan-500/20" />
            {hero.status}
          </p>
          <h1 className="mt-6 text-6xl md:text-8xl font-bold tracking-tight leading-[0.95]">{hero.name}</h1>
          <p className="mt-5 text-2xl md:text-3xl font-semibold tracking-tight text-neutral-700 dark:text-neutral-300">
            {hero.tagline.lead} <span className="text-cyan-700 dark:text-cyan-400">{hero.tagline.accent}</span>
          </p>
          <div className="mt-7 max-w-xl space-y-4 max-sm:order-last text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
            {hero.paragraphs.map((paragraph) => (
              <p key={paragraph}>
                <WithPlaceholders text={paragraph} />
              </p>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            {hero.buttons.map((button) => (
              <ButtonLink key={button.label} button={button} />
            ))}
          </div>
        </div>
        <TerminalPanel />
      </div>
    </section>
  )
}
