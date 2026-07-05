'use client'

import { motion } from 'framer-motion'
import { HOW_IT_WORKS } from '@/lib/constants'
import { SectionHeader } from '@/components/shared/SectionHeader'

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-secondary/20 px-4 py-20"
      aria-labelledby="how-heading"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeader
          id="how-heading"
          eyebrow="How it works"
          title="Just three simple steps"
          description="DevHelp is designed to get out of your way and let you ship."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {HOW_IT_WORKS.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="relative rounded-xl border border-border bg-card p-6"
            >
              <div className="mb-3 text-3xl font-black text-primary/20">
                {step.step}
              </div>
              <h3 className="mb-2 font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
