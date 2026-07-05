'use client'

import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useDownload } from '@/hooks/useDownload'
import { cn } from '@/lib/utils'

interface DownloadButtonProps {
  content: string
  filename: string
  className?: string
  label?: string
}

export function DownloadButton({
  content,
  filename,
  className,
  label,
}: DownloadButtonProps) {
  const { download } = useDownload()
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => download(content, filename)}
      className={cn('gap-1.5 text-xs', className)}
      aria-label={`Download ${filename}`}
    >
      <Download className="h-3.5 w-3.5" />
      {label && <span>{label}</span>}
    </Button>
  )
}
