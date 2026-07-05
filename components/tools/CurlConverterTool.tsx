'use client'

import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Trash2, Code2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { MonacoEditor } from '@/components/shared/MonacoEditor'
import { ResultCard } from '@/components/shared/ResultCard'
import { ErrorState } from '@/components/shared/ErrorState'
import { EmptyState } from '@/components/shared/EmptyState'
import { Spinner } from '@/components/ui/spinner'
import { convertCurl } from '@/services/curlConverter'
import type { CurlConverterResponse } from '@/types'
import { extractErrorMessage } from '@/utils/format'
import { CURL_LANGUAGES } from '@/lib/constants'

const EXAMPLE = `curl -X POST https://api.example.com/users \\
  -H 'Content-Type: application/json' \\
  -H 'Authorization: Bearer my-secret-token' \\
  -d '{"name":"Alice","email":"alice@example.com"}'`

export function CurlConverterTool() {
  const [curlInput, setCurlInput] = useState('')
  const [selectedLang, setSelectedLang] = useState('go')
  const [result, setResult] = useState<CurlConverterResponse | null>(null)

  const mutation = useMutation({
    mutationFn: convertCurl,
    onSuccess: setResult,
  })

  const handleConvert = () => {
    if (!curlInput.trim()) return
    mutation.mutate({ curl_command: curlInput, languages: [selectedLang] })
  }

  const handleClear = () => {
    setCurlInput('')
    setResult(null)
    mutation.reset()
  }

  const loadExample = () => {
    setCurlInput(EXAMPLE)
    setResult(null)
    mutation.reset()
  }

  const currentLang = CURL_LANGUAGES.find((l) => l.id === selectedLang)
  const snippet = result?.snippets?.[selectedLang] ?? ''

  return (
    <div className="space-y-6">
      {/* Language selector */}
      <div className="flex flex-wrap items-center gap-3">
        <label
          htmlFor="language-select"
          className="text-sm font-medium text-foreground"
        >
          Target language
        </label>
        <Select value={selectedLang} onValueChange={(v) => v && setSelectedLang(v)}>
          <SelectTrigger
            id="language-select"
            className="w-44"
            aria-label="Select target language"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CURL_LANGUAGES.map((lang) => (
              <SelectItem key={lang.id} value={lang.id}>
                {lang.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Input editor */}
      <MonacoEditor
        value={curlInput}
        onChange={setCurlInput}
        language="shell"
        height="240px"
        placeholder="Paste your cURL command here…"
      />

      {/* Actions */}
      <div className="flex flex-wrap gap-2">
        <Button
          onClick={handleConvert}
          disabled={!curlInput.trim() || mutation.isPending}
          className="gap-2"
        >
          {mutation.isPending ? (
            <Spinner size="sm" />
          ) : (
            <Code2 className="h-4 w-4" />
          )}
          Convert
        </Button>
        <Button variant="outline" onClick={loadExample} className="gap-2">
          <Sparkles className="h-4 w-4" />
          Load Example
        </Button>
        <Button
          variant="ghost"
          onClick={handleClear}
          disabled={!curlInput && !result}
          className="gap-2"
        >
          <Trash2 className="h-4 w-4" />
          Clear
        </Button>
      </div>

      {/* Error */}
      {mutation.isError && (
        <ErrorState message={extractErrorMessage(mutation.error)} />
      )}

      {/* Result */}
      <AnimatePresence>
        {snippet && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <ResultCard
              title={`${currentLang?.label ?? selectedLang} snippet`}
              copyText={snippet}
              downloadContent={snippet}
              downloadFilename={`request.${selectedLang}`}
            >
              <MonacoEditor
                value={snippet}
                language={currentLang?.monacoId ?? 'plaintext'}
                readOnly
                height="320px"
              />
            </ResultCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Parsed JSON card */}
      <AnimatePresence>
        {result?.json && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <ResultCard
              title="Parsed Request"
              copyText={JSON.stringify(result.json, null, 2)}
              downloadContent={JSON.stringify(result.json, null, 2)}
              downloadFilename="parsed.json"
            >
              <MonacoEditor
                value={JSON.stringify(result.json, null, 2)}
                language="json"
                readOnly
                height="180px"
              />
            </ResultCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty state */}
      {!result && !mutation.isPending && !mutation.isError && (
        <EmptyState
          title="No snippet yet"
          description="Paste a cURL command, choose a language, and click Convert."
        />
      )}
    </div>
  )
}
