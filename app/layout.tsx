import type { Metadata } from 'next'
import { Outfit } from 'next/font/google'
import { ThemeProvider } from '@/providers/ThemeProvider'
import { QueryProvider } from '@/providers/QueryProvider'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import './globals.css'

const outfit = Outfit({ subsets: ['latin'], variable: '--font-sans' })

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://devhelp.dev'
  ),
  title: {
    default: 'DevHelp — Developer Toolkit',
    template: '%s | DevHelp',
  },
  description:
    'A premium developer toolkit. Inspect HTTP, convert cURL, decode JWT, and generate type definitions — all in your browser.',
  keywords: [
    'HTTP inspector',
    'cURL converter',
    'JWT decoder',
    'JSON to TypeScript',
    'developer tools',
  ],
  authors: [{ name: 'DevHelp' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://devhelp.dev',
    siteName: 'DevHelp',
    title: 'DevHelp — Developer Toolkit',
    description:
      'Inspect HTTP, convert cURL, decode JWT, and generate type definitions.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'DevHelp' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DevHelp — Developer Toolkit',
    description:
      'Inspect HTTP, convert cURL, decode JWT, and generate type definitions.',
    images: ['/og.png'],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://devhelp.dev' },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className={outfit.variable}>
      <body className="min-h-screen bg-background font-sans antialiased">
        <ThemeProvider>
          <QueryProvider>
            <TooltipProvider>
              <Navbar />
              {children}
              <Footer />
              <Toaster position="bottom-right" richColors />
            </TooltipProvider>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
