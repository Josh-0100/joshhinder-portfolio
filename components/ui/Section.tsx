import type { SectionId } from '@/content/site'

export default function Section({ id, children }: { id: SectionId; children: React.ReactNode }) {
  return (
    <section id={id} className="border-t border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">{children}</div>
    </section>
  )
}
