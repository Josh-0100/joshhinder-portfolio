import FadeIn from '@/components/ui/FadeIn'
import Section from '@/components/ui/Section'
import SectionHeader from '@/components/ui/SectionHeader'
import { skillGroups } from '@/content/skills'

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeader id="skills" />
      <div className="grid gap-5 md:grid-cols-3">
        {skillGroups.map((group, i) => (
          <FadeIn
            key={group.label}
            className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6"
          >
            <p className="font-mono text-xs text-cyan-700 dark:text-cyan-400">{String(i + 1).padStart(2, '0')}</p>
            <h3 className="mt-3 text-xl font-bold tracking-tight">{group.label}</h3>
            <ul className="mt-5 border-t border-neutral-200 dark:border-neutral-800 pt-5 flex flex-wrap gap-x-2 gap-y-2 font-mono text-xs text-neutral-600 dark:text-neutral-400">
              {group.items.map((item, j) => (
                <li key={item}>
                  {item}
                  {j < group.items.length - 1 && <span aria-hidden className="ml-2 text-neutral-400 dark:text-neutral-600">/</span>}
                </li>
              ))}
            </ul>
          </FadeIn>
        ))}
      </div>
    </Section>
  )
}
