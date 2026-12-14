import FadeIn from '@/components/ui/FadeIn'
import { sectionNumber, sections, type SectionId } from '@/content/site'

export function SectionKicker({ id }: { id: SectionId }) {
  return (
    <p className="kicker text-cyan-700 dark:text-cyan-400">
      {sectionNumber(id)} <span aria-hidden>/</span> {sections[id].kicker}
    </p>
  )
}

export default function SectionHeader({ id }: { id: SectionId }) {
  const section: { title: string; intro?: string } = sections[id]

  return (
    <FadeIn className="mb-12 grid gap-6 md:grid-cols-[1fr_minmax(0,22rem)] md:items-end">
      <div>
        <SectionKicker id={id} />
        <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">{section.title}</h2>
      </div>
      {section.intro && (
        <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">{section.intro}</p>
      )}
    </FadeIn>
  )
}
