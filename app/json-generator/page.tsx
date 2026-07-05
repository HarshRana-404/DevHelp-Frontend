import type { Metadata } from 'next'
import { ToolPageLayout } from '@/components/tools/ToolPageLayout'
import { JSONGeneratorTool } from '@/components/tools/JSONGeneratorTool'

export const metadata: Metadata = {
  title: 'JSON Generator',
  description:
    'Paste any JSON and instantly generate Go structs and TypeScript interfaces with proper types, nesting, and optional root name.',
  alternates: { canonical: 'https://devhelp.dev/json-generator' },
  openGraph: {
    title: 'JSON Generator | DevHelp',
    description: 'Generate Go structs and TypeScript interfaces from any JSON.',
    url: 'https://devhelp.dev/json-generator',
  },
}

export default function JSONGeneratorPage() {
  return (
    <ToolPageLayout
      title="JSON Generator"
      description="Paste any JSON object and generate idiomatic Go structs and TypeScript interfaces with a single click."
    >
      <JSONGeneratorTool />
    </ToolPageLayout>
  )
}
