'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Star } from 'lucide-react'
import { ButtonLink } from '@/components/shared/ButtonLink'
import { GitHubIcon } from '@/components/shared/GitHubIcon'
import { Badge } from '@/components/ui/badge'
import { GITHUB_URL } from '@/lib/constants'

export function Hero() {
  return (
    <section className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-4 py-20 text-center">
      {/* Radial glow background */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(120,80,255,0.15),transparent)]" />
        <div className="absolute inset-0 bg-grid-white/[0.02] [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_100%)]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="space-y-6"
      >
        <Badge
          variant="secondary"
          className="border border-border/60 bg-secondary/50 px-3 py-1 text-xs backdrop-blur"
        >
          ✦ Open Source Developer Toolkit
        </Badge>

        <h1 className="mx-auto max-w-4xl text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Developer tools that{' '}
          <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            just work.
          </span>
        </h1>

        <p className="mx-auto max-w-xl text-lg text-muted-foreground">
          Inspect HTTP requests, convert cURL to code, decode JWTs, and generate
          type definitions. No account. No friction. No nonsense.
        </p>

        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <ButtonLink href="/http-inspector" size="lg" className="gap-2">
            Try the tools <ArrowRight className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink
            href={GITHUB_URL}
            external
            variant="outline"
            size="lg"
            className="gap-2"
          >
            <GitHubIcon />
            View on GitHub
          </ButtonLink>
        </div>

        {/* Stats row */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-4">
          {[
            { label: 'Tools', value: '4' },
            { label: 'Languages', value: '9' },
            { label: 'Sign-ups required', value: '0' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
