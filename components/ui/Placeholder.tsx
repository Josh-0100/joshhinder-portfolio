const PLACEHOLDER = /(\[[^\]]+\])/

export function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <mark className="rounded-sm px-1 bg-yellow-100 text-yellow-900 outline-2 outline-dashed outline-offset-1 outline-yellow-500 dark:bg-yellow-400/15 dark:text-yellow-200">
      {children}
    </mark>
  )
}

export function WithPlaceholders({ text }: { text: string }) {
  return text
    .split(PLACEHOLDER)
    .map((part, i) => (i % 2 === 1 ? <Placeholder key={i}>{part}</Placeholder> : part))
}
