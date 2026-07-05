import type { Metadata } from 'next'
import { ToolPageLayout } from '@/components/tools/ToolPageLayout'
import { JWTTool } from '@/components/tools/JWTTool'

export const metadata: Metadata = {
  title: 'JWT Toolkit',
  description:
    'Generate signed JWT tokens with custom claims or decode any JWT to inspect its header, payload, expiry, and signature validity.',
  alternates: { canonical: 'https://devhelp.dev/jwt-toolkit' },
  openGraph: {
    title: 'JWT Toolkit | DevHelp',
    description: 'Generate and decode JWT tokens with custom claims.',
    url: 'https://devhelp.dev/jwt-toolkit',
  },
}

export default function JWTToolkitPage() {
  return (
    <ToolPageLayout
      title="JWT Toolkit"
      description="Generate signed tokens with custom claims or decode any JWT to inspect its header, payload, signature, and expiration."
    >
      <JWTTool />
    </ToolPageLayout>
  )
}
