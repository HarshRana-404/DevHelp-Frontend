import type { Metadata } from 'next'
import { ToolPageLayout } from '@/components/tools/ToolPageLayout'
import { HTTPInspectorTool } from '@/components/tools/HTTPInspectorTool'

export const metadata: Metadata = {
  title: 'HTTP Inspector',
  description:
    'Parse and visualise raw HTTP/1.1 requests or cURL commands. Instantly see method, URL, headers, cookies, auth, and body breakdown.',
  alternates: { canonical: 'https://devhelp.dev/http-inspector' },
  openGraph: {
    title: 'HTTP Inspector | DevHelp',
    description: 'Parse raw HTTP requests and cURL commands into structured output.',
    url: 'https://devhelp.dev/http-inspector',
  },
}

export default function HTTPInspectorPage() {
  return (
    <ToolPageLayout
      title="HTTP Inspector"
      description="Parse a raw HTTP/1.1 request or cURL command into a structured breakdown of method, URL, headers, cookies, authorization, and body."
    >
      <HTTPInspectorTool />
    </ToolPageLayout>
  )
}
