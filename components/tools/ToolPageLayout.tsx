import { cn } from '@/lib/utils'

interface ToolPageLayoutProps {
  title: string
  description: string
  children: React.ReactNode
  className?: string
}

export function ToolPageLayout({
  title,
  description,
  children,
  className,
}: ToolPageLayoutProps) {
  return (
    <main className={cn('min-h-screen pt-20', className)}>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Page header */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2 text-muted-foreground">{description}</p>
        </header>

        {children}
      </div>
    </main>
  )
}
