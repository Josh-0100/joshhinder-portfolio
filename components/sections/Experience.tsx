import FadeIn from '@/components/ui/FadeIn'
import { WithPlaceholders } from '@/components/ui/Placeholder'
import Section from '@/components/ui/Section'
import SectionHeader from '@/components/ui/SectionHeader'
import { experience } from '@/content/experience'

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeader id="experience" />
      <FadeIn>
        <ul className="border-y border-neutral-200 dark:border-neutral-800 divide-y divide-neutral-200 dark:divide-neutral-800">
          {experience.map((entry) => (
            <li key={entry.title} className="grid gap-3 py-8 md:grid-cols-[12rem_1fr] md:gap-8">
              <p className="kicker text-[11px] pt-2 text-cyan-700 dark:text-cyan-400">{entry.kind}</p>
              <div>
                <h3 className="text-2xl font-bold tracking-tight">{entry.title}</h3>
                <p className="mt-1 font-mono text-xs text-neutral-600 dark:text-neutral-400">
                  <WithPlaceholders text={entry.context} />
                </p>
                {entry.summary && (
                  <p className="mt-3 text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    <WithPlaceholders text={entry.summary} />
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </FadeIn>
    </Section>
  )
}
