import Image from 'next/image'
import type { Screenshot } from '@/content/projects'

export default function Screenshots({ screenshots }: { screenshots: Screenshot[] }) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {screenshots.map((shot) => (
        <Image
          key={shot.alt}
          src={shot.src}
          alt={shot.alt}
          placeholder="blur"
          sizes="(min-width: 768px) 256px, 33vw"
          className="w-full h-auto rounded-2xl border border-neutral-200 dark:border-neutral-800"
        />
      ))}
    </div>
  )
}
