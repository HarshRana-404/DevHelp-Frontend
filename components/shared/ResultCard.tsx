import { cn } from '@/lib/utils'
import { CopyButton } from './CopyButton'
import { DownloadButton } from './DownloadButton'
import { ShareButton } from './ShareButton'

interface ResultCardProps {
  title?: string
  children: React.ReactNode
  copyText?: string
  downloadContent?: string
  downloadFilename?: string
  className?: string
  actions?: React.ReactNode
}

export function ResultCard({
  title,
  children,
  copyText,
  downloadContent,
  downloadFilename,
  className,
  actions,
}: ResultCardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-border bg-card shadow-sm',
        className
      )}
    >
      {(title || copyText || downloadContent) && (
        <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
          {title && (
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {title}
            </span>
          )}
          <div className="ml-auto flex items-center gap-1">
            {actions}
            {copyText && <CopyButton text={copyText} label="Copy" />}
            {downloadContent && downloadFilename && (
              <DownloadButton
                content={downloadContent}
                filename={downloadFilename}
                label="Download"
              />
            )}
            <ShareButton label="Share" />
          </div>
        </div>
      )}
      <div className="p-4">{children}</div>
    </div>
  )
}
