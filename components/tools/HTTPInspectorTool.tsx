'use client'

import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Trash2, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { MonacoEditor } from '@/components/shared/MonacoEditor'
import { ResultCard } from '@/components/shared/ResultCard'
import { ErrorState } from '@/components/shared/ErrorState'
import { EmptyState } from '@/components/shared/EmptyState'
import { Spinner } from '@/components/ui/spinner'
import { inspectHTTP } from '@/services/httpInspector'
import type { HTTPInspectorResponse } from '@/types'
import { prettyJSON } from '@/utils/format'

const RAW_HTTP_EXAMPLE = `GET /ping?foo=bar&baz=qux HTTP/1.1
Host: example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.e30.abc
Content-Type: application/json
Cookie: session=abc123; theme=dark

`

const CURL_EXAMPLE = `curl -X POST https://api.example.com/data \\
  -H 'Content-Type: application/json' \\
  -H 'Authorization: Bearer my-token' \\
  -d '{"key":"value","count":42}'`

function KVTable({ data }: { data: Record<string, string> }) {
  const entries = Object.entries(data)
  if (!entries.length)
    return <p className="text-xs text-muted-foreground italic">None</p>
  return (
    <table className="w-full text-xs">
      <tbody className="divide-y divide-border">
        {entries.map(([k, v]) => (
          <tr key={k} className="group">
            <td className="py-1.5 pr-4 font-mono font-medium text-foreground w-1/3 break-all">
              {k}
            </td>
            <td className="py-1.5 font-mono text-muted-foreground break-all">
              {v}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function HTTPInspectorTool() {
  const [inputMode, setInputMode] = useState<'raw_http' | 'curl'>('raw_http')
  const [value, setValue] = useState('')
  const [result, setResult] = useState<HTTPInspectorResponse | null>(null)

  const mutation = useMutation({
    mutationFn: inspectHTTP,
    onSuccess: setResult,
  })

  const handleSubmit = () => {
    if (!value.trim()) return
    const payload =
      inputMode === 'raw_http'
        ? { raw_http: value }
        : { curl_command: value }
    mutation.mutate(payload)
  }

  const handleClear = () => {
    setValue('')
    setResult(null)
    mutation.reset()
  }

  const loadExample = () => {
    setValue(inputMode === 'raw_http' ? RAW_HTTP_EXAMPLE : CURL_EXAMPLE)
    setResult(null)
    mutation.reset()
  }

  return (
    <div className="space-y-6">
      {/* Input mode selector */}
      <Tabs
        value={inputMode}
        onValueChange={(v) => {
          setInputMode(v as 'raw_http' | 'curl')
          setValue('')
          setResult(null)
          mutation.reset()
        }}
      >
        <TabsList>
          <TabsTrigger value="raw_http">Raw HTTP</TabsTrigger>
          <TabsTrigger value="curl">cURL Command</TabsTrigger>
        </TabsList>

        <TabsContent value="raw_http" className="mt-4">
          <MonacoEditor
            value={value}
            onChange={setValue}
            language="plaintext"
            height="280px"
            placeholder="Paste a raw HTTP/1.1 request…"
          />
        </TabsContent>

        <TabsContent value="curl" className="mt-4">
          <MonacoEditor
            value={value}
            onChange={setValue}
            language="shell"
            height="280px"
            placeholder="Paste a cURL command…"
          />
        </TabsContent>
      </Tabs>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-2">
        <Button
          onClick={handleSubmit}
          disabled={!value.trim() || mutation.isPending}
          className="gap-2"
        >
          {mutation.isPending ? (
            <Spinner size="sm" />
          ) : (
            <Search className="h-4 w-4" />
          )}
          Inspect
        </Button>
        <Button variant="outline" onClick={loadExample} className="gap-2">
          <Sparkles className="h-4 w-4" />
          Load Example
        </Button>
        <Button
          variant="ghost"
          onClick={handleClear}
          disabled={!value && !result}
          className="gap-2"
        >
          <Trash2 className="h-4 w-4" />
          Clear
        </Button>
      </div>

      {/* Error */}
      {mutation.isError && (
        <ErrorState
          error={mutation.error}
          onRetry={handleSubmit}
        />
      )}

      {/* Results */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="space-y-4"
          >
            {/* Summary row */}
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="font-mono">
                {result.method}
              </Badge>
              <Badge variant="outline" className="font-mono text-xs">
                {result.url}
              </Badge>
              {result.content_type && (
                <Badge variant="outline" className="text-xs">
                  {result.content_type}
                </Badge>
              )}
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              {/* Headers */}
              <ResultCard title="Headers">
                <KVTable data={result.headers} />
              </ResultCard>

              {/* Query Params */}
              <ResultCard title="Query Parameters">
                <KVTable data={result.query_params} />
              </ResultCard>

              {/* Cookies */}
              <ResultCard title="Cookies">
                <KVTable data={result.cookies} />
              </ResultCard>

              {/* Authorization */}
              <ResultCard title="Authorization">
                {result.authorization.type ? (
                  <div className="space-y-1 text-xs">
                    <div>
                      <span className="font-medium text-muted-foreground">
                        Type:{' '}
                      </span>
                      <span className="font-mono text-foreground">
                        {result.authorization.type}
                      </span>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">
                        Credentials:{' '}
                      </span>
                      <span className="break-all font-mono text-foreground">
                        {result.authorization.credentials}
                      </span>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs italic text-muted-foreground">None</p>
                )}
              </ResultCard>

              {/* Body */}
              {result.body && (
                <ResultCard
                  title="Body"
                  copyText={result.body}
                  downloadContent={result.body}
                  downloadFilename="body.txt"
                  className="lg:col-span-2"
                >
                  <MonacoEditor
                    value={
                      result.parsed_json
                        ? prettyJSON(result.parsed_json)
                        : result.body
                    }
                    language={
                      result.content_type?.includes('json') ? 'json' : 'plaintext'
                    }
                    readOnly
                    height="200px"
                  />
                </ResultCard>
              )}

              {/* Parsed Form */}
              {result.parsed_form &&
                Object.keys(result.parsed_form).length > 0 && (
                  <ResultCard title="Form Fields" className="lg:col-span-2">
                    <KVTable data={result.parsed_form} />
                  </ResultCard>
                )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty state */}
      {!result && !mutation.isPending && !mutation.isError && (
        <EmptyState
          title="No results yet"
          description="Paste a raw HTTP request or cURL command above and click Inspect."
        />
      )}
    </div>
  )
}
