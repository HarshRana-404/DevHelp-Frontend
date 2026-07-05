import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { VariantProps } from 'class-variance-authority'

type ButtonVariants = VariantProps<typeof buttonVariants>

interface ButtonLinkProps extends ButtonVariants {
  href: string
  external?: boolean
  className?: string
  children: React.ReactNode
  'aria-label'?: string
}

/**
 * Renders an anchor or Next.js Link styled as a Button.
 * Use this instead of <Button asChild> since the shadcn/Base-UI Button
 * in this project does not support the asChild/Slot pattern.
 */
export function ButtonLink({
  href,
  external,
  variant = 'default',
  size = 'default',
  className,
  children,
  'aria-label': ariaLabel,
}: ButtonLinkProps) {
  const cls = cn(buttonVariants({ variant, size }), className)

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cls}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {children}
    </Link>
  )
}
