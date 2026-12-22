import FadeIn from '@/components/ui/FadeIn'
import { sectionNumber, sections, type SectionId } from '@/content/site'

export function SectionKicker({ id }: { id: SectionId }) {
  return (
    <p className="kicker text-cyan-700 dark:text-cyan-400">
      {sectionNumber(id)}
    </p>
  )
}

export default function SectionHeader({ id }: { id: SectionId }) {
  return (
    <FadeIn className="mb-12">
      <SectionKicker id={id} />
      <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">{sections[id].title}</h2>
    </FadeIn>
  )
}
