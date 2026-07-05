export * from './api'

export type Language = {
  id: string
  label: string
  monacoId: string
}

export type Tool = {
  id: string
  title: string
  description: string
  href: string
  icon: string
  gradient: string
  badge?: string
}
