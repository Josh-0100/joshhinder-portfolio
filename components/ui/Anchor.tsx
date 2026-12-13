import Link from 'next/link'

type AnchorProps = {
  href: string
  className?: string
  children: React.ReactNode
}

export default function Anchor({ href, className, children }: AnchorProps) {
  if (href.startsWith('/')) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    )
  }
  const opensNewTab = href.startsWith('http')
  return (
    <a
      href={href}
      className={className}
      target={opensNewTab ? '_blank' : undefined}
      rel={opensNewTab ? 'noopener noreferrer' : undefined}
    >
      {children}
    </a>
  )
}
