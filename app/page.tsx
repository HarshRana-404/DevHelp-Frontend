import type { Metadata } from 'next'
import { Hero } from '@/components/home/Hero'
import { ToolCards } from '@/components/home/ToolCards'
import { HowItWorks } from '@/components/home/HowItWorks'
import { FAQ } from '@/components/home/FAQ'
import { GitHubCTA } from '@/components/home/GitHubCTA'

export const metadata: Metadata = {
  title: 'DevHelp — Developer Toolkit',
  description:
    'A premium developer toolkit. Inspect HTTP, convert cURL to code, decode JWTs, and generate TypeScript / Go types — all in your browser, for free.',
  alternates: { canonical: 'https://devhelp.dev' },
}

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ToolCards />
      <HowItWorks />
      <FAQ />
      <GitHubCTA />
    </main>
  )
}
