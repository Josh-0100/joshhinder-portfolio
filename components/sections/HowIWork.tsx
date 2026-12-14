import FadeIn from '@/components/ui/FadeIn'
import Section from '@/components/ui/Section'
import { SectionKicker } from '@/components/ui/SectionHeader'
import { howIWork, howIWorkSteps, sections } from '@/content/site'

export default function HowIWork() {
  return (
    <Section id="how-i-work">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <FadeIn>
          <SectionKicker id="how-i-work" />
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight leading-[1.08]">
            {sections['how-i-work'].title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">{howIWork}</p>
        </FadeIn>
        <FadeIn>
          <ol className="border-y border-neutral-200 dark:border-neutral-800 divide-y divide-neutral-200 dark:divide-neutral-800 lg:mt-10">
            {howIWorkSteps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[2.5rem_1fr] py-6">
                <span className="font-mono text-xs pt-1.5 text-cyan-700 dark:text-cyan-400">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </FadeIn>
      </div>
    </Section>
  )
}
