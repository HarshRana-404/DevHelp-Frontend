'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Network, Terminal, KeyRound, Braces } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { TOOLS } from '@/lib/constants'
import { cn } from '@/lib/utils'

const ICON_MAP: Record<string, React.ReactNode> = {
  Network: <Network className="h-5 w-5" />,
  Terminal: <Terminal className="h-5 w-5" />,
  KeyRound: <KeyRound className="h-5 w-5" />,
  Braces: <Braces className="h-5 w-5" />,
}

export function ToolCards() {
  return (
    <section
      id="tools"
      className="px-4 py-20"
      aria-labelledby="tools-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
            Tools
          </p>
          <h2
            id="tools-heading"
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Everything you need
          </h2>
          <p className="mt-3 text-muted-foreground">
            Four powerful tools, zero friction.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TOOLS.map((tool, i) => (
            <motion.div
              key={tool.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                href={tool.href}
                className="group relative flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-sm transition-all duration-200 hover:border-primary/40 hover:shadow-md hover:shadow-primary/5"
                aria-label={`Open ${tool.title}`}
              >
                <div
                  className={cn(
                    'absolute inset-0 -z-10 rounded-xl bg-gradient-to-br opacity-0 transition-opacity duration-200 group-hover:opacity-100',
                    tool.gradient
                  )}
                />

                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    {ICON_MAP[tool.icon]}
                  </div>
                  {tool.badge && (
                    <Badge
                      variant="secondary"
                      className="text-xs"
                    >
                      {tool.badge}
                    </Badge>
                  )}
                </div>

                <h3 className="mb-2 font-semibold text-foreground">
                  {tool.title}
                </h3>
                <p className="flex-1 text-sm text-muted-foreground">
                  {tool.description}
                </p>

                <div className="mt-4 flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Open tool <ArrowRight className="h-3 w-3" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
