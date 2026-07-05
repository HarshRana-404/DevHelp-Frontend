import Link from 'next/link'
import { Zap } from 'lucide-react'
import { GitHubIcon } from '@/components/shared/GitHubIcon'
import { GITHUB_URL, TOOLS } from '@/lib/constants'

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-3">
            <Link
              href="/"
              className="flex items-center gap-2 font-bold text-foreground"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Zap className="h-4 w-4" />
              </span>
              <span className="text-sm tracking-tight">DevHelp</span>
            </Link>
            <p className="text-xs text-muted-foreground">
              A premium developer toolkit. Open source and free forever.
            </p>
          </div>

          {/* Tools */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Tools
            </h3>
            <ul className="space-y-2">
              {TOOLS.map((tool) => (
                <li key={tool.id}>
                  <Link
                    href={tool.href}
                    className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {tool.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Open Source */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Open Source
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
                >
                  <GitHubIcon />
                  GitHub
                </a>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Info
            </h3>
            <p className="text-xs text-muted-foreground">
              No sign-up. No data stored. Stateless by design.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-border/40 pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} DevHelp. Built with ❤️ by developers,
          for developers.
        </div>
      </div>
    </footer>
  )
}
