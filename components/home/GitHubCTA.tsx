'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { ButtonLink } from '@/components/shared/ButtonLink'
import { GitHubIcon } from '@/components/shared/GitHubIcon'
import { GITHUB_URL } from '@/lib/constants'

export function GitHubCTA() {
  return (
    <section className="px-4 py-20" aria-label="GitHub call to action">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-3xl rounded-2xl border border-border bg-gradient-to-br from-card to-secondary/20 p-10 text-center shadow-xl"
      >
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-foreground text-background">
          <GitHubIcon className="h-6 w-6" />
        </div>
        <h2 className="mb-3 text-2xl font-bold text-foreground">
          Open source &amp; community driven
        </h2>
        <p className="mb-6 text-muted-foreground">
          DevHelp is fully open source. Contribute a new tool, report a bug, or
          just drop a star if it helped you.
        </p>
        <ButtonLink href={GITHUB_URL} external size="lg" className="gap-2">
          <Star className="h-4 w-4" />
          Star on GitHub
        </ButtonLink>
      </motion.div>
    </section>
  )
}
