import Image from 'next/image'
import type { Screenshot } from '@/content/projects'

export default function Figure({ shot, number }: { shot: Screenshot; number: number }) {
  return (
    <figure className="my-10">
      <Image
        src={shot.src}
        alt={shot.alt}
        placeholder="blur"
        sizes="(min-width: 800px) 768px, 100vw"
        className="w-full h-auto rounded-xl border border-neutral-200 dark:border-neutral-800"
      />
      {shot.caption && (
        <figcaption className="mt-3 text-sm text-neutral-600 dark:text-neutral-400">
          <span className="kicker mr-2 text-[11px] text-cyan-700 dark:text-cyan-400">Fig. {String(number).padStart(2, '0')}</span>
          {shot.caption}
        </figcaption>
      )}
    </figure>
  )
}
