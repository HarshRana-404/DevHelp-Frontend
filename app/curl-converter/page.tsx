import type { Metadata } from 'next'
import { ToolPageLayout } from '@/components/tools/ToolPageLayout'
import { CurlConverterTool } from '@/components/tools/CurlConverterTool'

export const metadata: Metadata = {
  title: 'cURL Converter',
  description:
    'Convert cURL commands to idiomatic Go, Python, JavaScript, Java, Ruby, C, C++, Kotlin, and JSON code snippets instantly.',
  alternates: { canonical: 'https://devhelp.dev/curl-converter' },
  openGraph: {
    title: 'cURL Converter | DevHelp',
    description: 'Convert cURL to Go, Python, JS, Java, and more.',
    url: 'https://devhelp.dev/curl-converter',
  },
}

export default function CurlConverterPage() {
  return (
    <ToolPageLayout
      title="cURL Converter"
      description="Paste a cURL command, pick a target language, and get clean idiomatic code in seconds."
    >
      <CurlConverterTool />
    </ToolPageLayout>
  )
}
