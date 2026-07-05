'use client'

import dynamic from 'next/dynamic'
import { Spinner } from '@/components/ui/spinner'
import { useTheme } from 'next-themes'

const Editor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center">
      <Spinner size="lg" className="text-muted-foreground" />
    </div>
  ),
})

interface MonacoEditorProps {
  value: string
  onChange?: (value: string) => void
  language?: string
  readOnly?: boolean
  height?: string
  placeholder?: string
}

export function MonacoEditor({
  value,
  onChange,
  language = 'plaintext',
  readOnly = false,
  height = '300px',
}: MonacoEditorProps) {
  const { resolvedTheme } = useTheme()

  return (
    <div
      className="overflow-hidden rounded-lg border border-border bg-[#1e1e1e]"
      style={{ height }}
    >
      <Editor
        height={height}
        language={language}
        value={value}
        theme={resolvedTheme === 'light' ? 'vs' : 'vs-dark'}
        onChange={(v) => onChange?.(v ?? '')}
        options={{
          readOnly,
          minimap: { enabled: false },
          fontSize: 13,
          lineNumbers: 'on',
          scrollBeyondLastLine: false,
          automaticLayout: true,
          wordWrap: 'on',
          padding: { top: 12, bottom: 12 },
          renderLineHighlight: 'none',
          contextmenu: false,
          folding: false,
          tabSize: 2,
        }}
      />
    </div>
  )
}
