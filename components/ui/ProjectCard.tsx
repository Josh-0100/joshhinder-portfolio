import Image from 'next/image'
import Anchor from '@/components/ui/Anchor'
import { Placeholder } from '@/components/ui/Placeholder'
import type { Project } from '@/content/projects'

function ProjectMedia({ project }: { project: Project }) {
  const { cover, screenshots } = project

  if (cover) {
    return (
      <Image
        src={cover.src}
        alt={cover.alt}
        placeholder="blur"
        sizes="(min-width: 1152px) 552px, (min-width: 768px) 50vw, 100vw"
        className="h-full w-full object-cover object-left-top"
      />
    )
  }
  if (Array.isArray(screenshots)) {
    return (
      <div className="flex h-full items-start justify-center gap-3 px-5 pt-6">
        {screenshots.map((shot) => (
          <Image
            key={shot.alt}
            src={shot.src}
            alt={shot.alt}
            placeholder="blur"
            sizes="(min-width: 1152px) 166px, (min-width: 768px) 15vw, 28vw"
            className="w-[30%] h-auto rounded-xl border border-neutral-700"
          />
        ))}
      </div>
    )
  }
  if (typeof screenshots === 'string') {
    return (
      <div className="grid h-full place-items-center text-sm">
        <Placeholder>{screenshots}</Placeholder>
      </div>
    )
  }
  return null
}

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { slug, category, name, credit, summary, facts, links, sampleDataNote } = project

  return (
    <article
      id={slug}
      className="group scroll-mt-24 flex h-full flex-col overflow-clip rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 transition-colors hover:border-cyan-600/50 dark:hover:border-cyan-400/40"
    >
      <div className="relative aspect-[16/10] overflow-clip border-b border-neutral-200 dark:border-neutral-800 bg-neutral-950">
        <div aria-hidden className="backdrop-dots absolute inset-0 opacity-60" />
        <div className="relative h-full">
          <ProjectMedia project={project} />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <p className="kicker text-[11px] text-cyan-700 dark:text-cyan-400">
          {String(index + 1).padStart(2, '0')} <span aria-hidden>/</span> {category}
        </p>
        <h3 className="text-2xl font-bold tracking-tight">
          {name}
          {credit && <span className="block mt-1 text-sm font-normal text-neutral-500 dark:text-neutral-400">{credit}</span>}
        </h3>
        <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{summary}</p>
        {sampleDataNote && <p className="text-xs text-neutral-600 dark:text-neutral-400">{sampleDataNote}</p>}

        <ul className="flex flex-wrap gap-2">
          {facts.map((fact) => (
            <li
              key={fact}
              className="rounded border border-neutral-300 dark:border-neutral-700 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-neutral-600 dark:text-neutral-400"
            >
              {fact}
            </li>
          ))}
        </ul>

        {links.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-2">
            {links.map((link) => (
              <Anchor
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-cyan-700 dark:text-cyan-400 hover:underline underline-offset-4"
              >
                {link.label} <span aria-hidden>↗</span>
              </Anchor>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
