import Anchor from '@/components/ui/Anchor'
import type { ButtonLink as ButtonLinkSpec } from '@/content/site'

const variantStyles: Record<ButtonLinkSpec['variant'], string> = {
  primary: 'bg-cyan-700 hover:bg-cyan-800 text-white',
  secondary:
    'bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-cyan-500 dark:hover:border-cyan-400',
}

export default function ButtonLink({ button, className = '' }: { button: ButtonLinkSpec; className?: string }) {
  return (
    <Anchor
      href={button.href}
      className={`inline-flex items-center justify-center px-5 py-3 rounded-xl font-semibold text-sm transition-colors ${variantStyles[button.variant]} ${className}`}
    >
      {button.label}
    </Anchor>
  )
}
