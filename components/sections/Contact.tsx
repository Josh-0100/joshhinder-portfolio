import ButtonLink from '@/components/ui/ButtonLink'
import FadeIn from '@/components/ui/FadeIn'
import Radar from '@/components/ui/Radar'
import { SectionKicker } from '@/components/ui/SectionHeader'
import { contact, hero, sections } from '@/content/site'

export default function Contact() {
  return (
    <footer id="contact" className="border-t border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto max-w-6xl px-6 pt-20 md:pt-28">
        <FadeIn className="relative isolate overflow-clip rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-6 py-12 md:px-12 md:py-16">
          <Radar />
          <SectionKicker id="contact" />
          <h2 className="mt-4 text-4xl md:text-6xl font-bold tracking-tight">{sections.contact.title}</h2>
          <p className="mt-5 max-w-md text-lg text-neutral-600 dark:text-neutral-400">{contact.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {contact.buttons.map((button) => (
              <ButtonLink key={button.href} button={button} />
            ))}
          </div>
          <p className="mt-6 text-sm text-neutral-500 dark:text-neutral-400">{contact.location}</p>
        </FadeIn>
      </div>

      <div className="mx-auto mt-16 flex max-w-6xl items-center justify-between gap-4 border-t border-neutral-200 dark:border-neutral-800 px-6 py-8">
        <p className="kicker text-[11px] text-neutral-600 dark:text-neutral-400">
          © 2026 {hero.name} <span aria-hidden>/</span> Portfolio
        </p>
        <a href="#hero" className="kicker text-[11px] text-neutral-600 dark:text-neutral-300 hover:text-cyan-700 dark:hover:text-cyan-400">
          Back to top <span aria-hidden>↑</span>
        </a>
      </div>
    </footer>
  )
}
