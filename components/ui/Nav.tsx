import Link from 'next/link'
import Anchor from '@/components/ui/Anchor'
import ThemeToggle from '@/components/ui/ThemeToggle'
import { contact, hero, sections } from '@/content/site'

const [email, linkedIn] = contact.links

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-100/85 dark:bg-neutral-950/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        <Link href="/" className="flex items-center gap-3">
          <span
            aria-hidden
            className="grid size-7 shrink-0 place-items-center rounded-full border-2 border-cyan-600 dark:border-cyan-400 font-mono text-[10px] font-bold text-cyan-700 dark:text-cyan-400"
          >
            JH
          </span>
          <span className="kicker font-semibold text-neutral-900 dark:text-neutral-100">{hero.name}</span>
        </Link>

        <div className="flex items-center gap-2 md:gap-7">
          <div className="hidden md:flex items-center gap-7">
            {Object.entries(sections)
              .filter(([id]) => id !== 'contact')
              .map(([id, section]) => (
                <a
                  key={id}
                  href={`/#${id}`}
                  className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-50 transition-colors"
                >
                  {section.nav}
                </a>
              ))}
          </div>
          <Anchor
            href={linkedIn.href}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-700 dark:text-cyan-400 hover:underline underline-offset-4"
          >
            {linkedIn.label} <span aria-hidden>↗</span>
          </Anchor>
          <Anchor
            href={email.href}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-neutral-300 dark:border-neutral-700 px-4 py-2 text-sm font-semibold hover:border-cyan-600 dark:hover:border-cyan-400 transition-colors"
          >
            Get in touch <span aria-hidden>↗</span>
          </Anchor>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  )
}
