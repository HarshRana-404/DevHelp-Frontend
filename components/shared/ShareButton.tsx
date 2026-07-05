'use client'

import { Share2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard'
import { cn } from '@/lib/utils'

interface ShareButtonProps {
  className?: string
  label?: string
}

export function ShareButton({ className, label }: ShareButtonProps) {
  const { copied, copy } = useCopyToClipboard()

  const handleShare = () => {
    copy(typeof window !== 'undefined' ? window.location.href : '')
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleShare}
      className={cn('gap-1.5 text-xs', className)}
      aria-label="Share this page"
    >
      <Share2 className="h-3.5 w-3.5" />
      {label && <span>{copied ? 'Link copied!' : label}</span>}
    </Button>
  )
}
