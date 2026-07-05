import { ButtonLink } from '@/components/shared/ButtonLink'

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 pt-20 text-center">
      <p className="text-7xl font-black text-primary/20">404</p>
      <h1 className="mt-4 text-2xl font-bold text-foreground">
        Page not found
      </h1>
      <p className="mt-2 text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <ButtonLink href="/" className="mt-6">
        Back to home
      </ButtonLink>
    </main>
  )
}
