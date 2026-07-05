'use client'

import { AlertCircle, Coffee } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface ErrorStateProps {
  /** The raw error object — used to detect wake-up vs real errors. */
  error?: unknown
  /** Fallback plain-text message for non-wake-up errors. */
  message?: string
  /** Optional retry callback shown on both error types. */
  onRetry?: () => void
  className?: string
}

function isWakeUp(error: unknown): boolean {
  return error instanceof Error && error.message === '__WAKE_UP__'
}

export function ErrorState({
  error,
  message,
  onRetry,
  className,
}: ErrorStateProps) {
  if (error && isWakeUp(error)) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        role="status"
        aria-live="polite"
        className={cn(
          'flex flex-col items-center gap-4 rounded-xl border border-amber-500/30 bg-amber-500/10 px-6 py-8 text-center',
          className
        )}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/15 text-amber-500">
          <Coffee className="h-6 w-6" aria-hidden="true" />
        </div>

        <div className="space-y-1.5">
          <p className="text-sm font-semibold text-amber-600 dark:text-amber-400">
            Hang tight — the service is waking up
          </p>
          <p className="max-w-xs text-xs text-amber-700/80 dark:text-amber-300/70">
            The backend was idle and is spinning back up. This usually takes
            10–30 seconds. Please retry in a moment.
          </p>
        </div>

        {onRetry && (
          <Button
            variant="outline"
            size="sm"
            onClick={onRetry}
            className="border-amber-500/40 text-amber-600 hover:bg-amber-500/10 dark:text-amber-400"
          >
            Retry now
          </Button>
        )}
      </motion.div>
    )
  }

  // Default error state
  const text = message ?? (error instanceof Error ? error.message : 'An unexpected error occurred.')

  return (
    <div
      role="alert"
      className={cn(
        'flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive',
        className
      )}
    >
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <div className="flex-1 space-y-2">
        <p>{text}</p>
        {onRetry && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onRetry}
            className="h-auto p-0 text-xs text-destructive underline-offset-2 hover:underline"
          >
            Try again
          </Button>
        )}
      </div>
    </div>
  )
}
