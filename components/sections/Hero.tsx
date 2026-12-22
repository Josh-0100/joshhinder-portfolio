import ButtonLink from '@/components/ui/ButtonLink'
import ParallaxBackdrop from '@/components/ui/ParallaxBackdrop'
import { hero } from '@/content/site'

export default function Hero() {
  return (
    <section id="hero" className="relative isolate overflow-clip">
      <ParallaxBackdrop />
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="flex flex-col">
          <p className="kicker flex items-center gap-2.5 text-cyan-800 dark:text-cyan-400">
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-cyan-500 ring-4 ring-cyan-500/20" />
            {hero.status}
          </p>
          <h1 className="mt-6 text-6xl md:text-8xl font-bold tracking-tight leading-[0.95]">{hero.name}</h1>
          <div className="mt-9 flex flex-wrap gap-3">
            {hero.buttons.map((button) => (
              <ButtonLink key={button.label} button={button} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
