import type { Tool } from '@/types'

export const SITE_NAME = 'DevHelp'
export const SITE_DESCRIPTION =
  'A premium developer toolkit. Inspect HTTP, convert cURL, decode JWT, and generate types — all in your browser.'
export const SITE_URL = 'https://devhelp.dev'
export const GITHUB_URL = 'https://github.com/HarshRana-404/DevHelp-Backend'

export const TOOLS: Tool[] = [
  {
    id: 'http-inspector',
    title: 'HTTP Inspector',
    description:
      'Parse and visualise raw HTTP requests or cURL commands into structured method, URL, headers, body, cookies, and auth breakdown.',
    href: '/http-inspector',
    icon: 'Network',
    gradient: 'from-blue-500/20 to-cyan-500/20',
    badge: 'Popular',
  },
  {
    id: 'curl-converter',
    title: 'cURL Converter',
    description:
      'Convert cURL commands to idiomatic Go, Python, JavaScript, Java, Ruby, C, C++, Kotlin, and JSON snippets instantly.',
    href: '/curl-converter',
    icon: 'Terminal',
    gradient: 'from-purple-500/20 to-pink-500/20',
  },
  {
    id: 'jwt-toolkit',
    title: 'JWT Toolkit',
    description:
      'Generate signed JWTs with custom claims or decode any token to inspect header, payload, expiry, and signature validity.',
    href: '/jwt-toolkit',
    icon: 'KeyRound',
    gradient: 'from-amber-500/20 to-orange-500/20',
  },
  {
    id: 'json-generator',
    title: 'JSON Generator',
    description:
      'Paste JSON and instantly generate Go structs and TypeScript interfaces with proper types, nesting, and optional root name.',
    href: '/json-generator',
    icon: 'Braces',
    gradient: 'from-emerald-500/20 to-teal-500/20',
  },
]

export const CURL_LANGUAGES = [
  { id: 'go', label: 'Go', monacoId: 'go' },
  { id: 'python', label: 'Python', monacoId: 'python' },
  { id: 'javascript', label: 'JavaScript', monacoId: 'javascript' },
  { id: 'java', label: 'Java', monacoId: 'java' },
  { id: 'ruby', label: 'Ruby', monacoId: 'ruby' },
  { id: 'c', label: 'C', monacoId: 'c' },
  { id: 'cpp', label: 'C++', monacoId: 'cpp' },
  { id: 'kotlin', label: 'Kotlin', monacoId: 'kotlin' },
  { id: 'json', label: 'JSON', monacoId: 'json' },
]

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Paste your input',
    description:
      'Drop in a raw HTTP request, cURL command, JWT token, or JSON blob into the Monaco editor.',
  },
  {
    step: '02',
    title: 'Hit Convert',
    description:
      'Our backend parses your input in milliseconds and returns structured, beautiful output.',
  },
  {
    step: '03',
    title: 'Copy and ship',
    description:
      'Copy the result, download it, or share a link. Zero account required, zero friction.',
  },
]

export const FAQ = [
  {
    q: 'Is DevHelp free?',
    a: 'Yes. DevHelp is completely free and open source. No sign-up, no limits, no ads.',
  },
  {
    q: 'Does DevHelp store my data?',
    a: 'No. Inputs are sent to the backend only for parsing and are never persisted. Everything is stateless.',
  },
  {
    q: 'Can I self-host?',
    a: 'Absolutely. The backend is a single Go binary and the frontend is a standard Next.js app. See the README.',
  },
  {
    q: 'Which JWT algorithms are supported?',
    a: 'Currently HMAC-SHA256 (HS256). More algorithms are on the roadmap.',
  },
  {
    q: 'How do I contribute?',
    a: 'Open an issue or PR on GitHub. All contributions are welcome.',
  },
]
