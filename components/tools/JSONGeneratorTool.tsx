'use client'

import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Trash2, Braces } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { MonacoEditor } from '@/components/shared/MonacoEditor'
import { ResultCard } from '@/components/shared/ResultCard'
import { ErrorState } from '@/components/shared/ErrorState'
import { EmptyState } from '@/components/shared/EmptyState'
import { Spinner } from '@/components/ui/spinner'
import { generateTypes } from '@/services/jsonGenerator'
import type { JSONGeneratorResponse } from '@/types'
import { extractErrorMessage } from '@/utils/format'

const EXAMPLE_JSON = `{
  "id": 1,
  "name": "Alice",
  "email": "alice@example.com",
  "age": 30,
  "active": true,
  "tags": ["admin", "user"],
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "zip": "10001"
  }
}`

export function JSONGeneratorTool() {
  const [jsonInput, setJsonInput] = useState('')
  const [rootName, setRootName] = useState('')
  const [result, setResult] = useState<JSONGeneratorResponse | null>(null)

  const mutation = useMutation({
    mutationFn: generateTypes,
    onSuccess: setResult,
  })

  const handleGenerate = () => {
    if (!jsonInput.trim()) return
    mutation.mutate({ json: jsonInput, root_name: rootName || undefined })
  }

  const handleClear = () => {
    setJsonInput('')
    setRootName('')
    setResult(null)
    mutation.reset()
  }

  const loadExample = () => {
    setJsonInput(EXAMPLE_JSON)
    setRootName('User')
    setResult(null)
    mutation.reset()
  }

  return (
    <div className="space-y-6">
      {/* Root name input */}
      <div className="max-w-xs">
        <Label htmlFor="root-name" className="mb-1.5 block text-sm">
          Root type name{' '}
          <span className="text-muted-foreground">(optional, defaults to "Root")</span>
        </Label>
        <Input
          id="root-name"
          value={rootName}
          onChange={(e) => setRootName(e.target.value)}
          placeholder="User"
        />
      </div>

      {/* JSON Input */}
      <div>
        <Label className="mb-2 block text-sm">
          JSON Input <span className="text-destructive">*</span>
        </Label>
        <MonacoEditor
          value={jsonInput}
          onChange={setJsonInput}
          language="json"
          height="280px"
        />
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-2">
        <Button
          onClick={handleGenerate}
          disabled={!jsonInput.trim() || mutation.isPending}
          className="gap-2"
        >
          {mutation.isPending ? (
            <Spinner size="sm" />
          ) : (
            <Braces className="h-4 w-4" />
          )}
          Generate Types
        </Button>
        <Button variant="outline" onClick={loadExample} className="gap-2">
          <Sparkles className="h-4 w-4" />
          Load Example
        </Button>
        <Button
          variant="ghost"
          onClick={handleClear}
          disabled={!jsonInput && !result}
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
          onRetry={handleGenerate}
        />
      )}

      {/* Results */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <Tabs defaultValue="typescript">
              <TabsList className="mb-4">
                <TabsTrigger value="typescript">TypeScript</TabsTrigger>
                <TabsTrigger value="go">Go Struct</TabsTrigger>
              </TabsList>

              <TabsContent value="typescript">
                <ResultCard
                  title="TypeScript Interface"
                  copyText={result.typescript_interface}
                  downloadContent={result.typescript_interface}
                  downloadFilename={`${rootName || 'types'}.ts`}
                >
                  <MonacoEditor
                    value={result.typescript_interface}
                    language="typescript"
                    readOnly
                    height="300px"
                  />
                </ResultCard>
              </TabsContent>

              <TabsContent value="go">
                <ResultCard
                  title="Go Struct"
                  copyText={result.go_struct}
                  downloadContent={result.go_struct}
                  downloadFilename={`${rootName || 'types'}.go`}
                >
                  <MonacoEditor
                    value={result.go_struct}
                    language="go"
                    readOnly
                    height="300px"
                  />
                </ResultCard>
              </TabsContent>
            </Tabs>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty state */}
      {!result && !mutation.isPending && !mutation.isError && (
        <EmptyState
          title="No types generated yet"
          description="Paste your JSON above and click Generate Types."
        />
      )}
    </div>
  )
}
