'use client'

import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Trash2, KeyRound, Unlock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { MonacoEditor } from '@/components/shared/MonacoEditor'
import { ResultCard } from '@/components/shared/ResultCard'
import { ErrorState } from '@/components/shared/ErrorState'
import { EmptyState } from '@/components/shared/EmptyState'
import { Spinner } from '@/components/ui/spinner'
import { generateJWT, decodeJWT } from '@/services/jwtTool'
import type { JWTGenerateResponse, JWTDecodeResponse } from '@/types'
import { prettyJSON, formatDate } from '@/utils/format'

const DEFAULT_CLAIMS = `{
  "sub": "user_123",
  "name": "Alice",
  "role": "admin",
  "iat": 1700000000
}`

const EXAMPLE_TOKEN =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyXzEyMyIsIm5hbWUiOiJBbGljZSIsInJvbGUiOiJhZG1pbiJ9.placeholder'

export function JWTTool() {
  // Generate state
  const [secret, setSecret] = useState('')
  const [claims, setClaims] = useState(DEFAULT_CLAIMS)
  const [expiresIn, setExpiresIn] = useState('3600')
  const [genResult, setGenResult] = useState<JWTGenerateResponse | null>(null)

  // Decode state
  const [token, setToken] = useState('')
  const [decodeSecret, setDecodeSecret] = useState('')
  const [decodeResult, setDecodeResult] = useState<JWTDecodeResponse | null>(
    null
  )

  const generateMutation = useMutation({
    mutationFn: generateJWT,
    onSuccess: setGenResult,
  })

  const decodeMutation = useMutation({
    mutationFn: decodeJWT,
    onSuccess: setDecodeResult,
  })

  const handleGenerate = () => {
    let parsedClaims: Record<string, unknown>
    try {
      parsedClaims = JSON.parse(claims)
    } catch {
      return
    }
    generateMutation.mutate({
      secret,
      claims: parsedClaims,
      expires_in_seconds: expiresIn ? parseInt(expiresIn, 10) : 3600,
    })
  }

  const handleDecode = () => {
    if (!token.trim()) return
    decodeMutation.mutate({ token, secret: decodeSecret || undefined })
  }

  return (
    <Tabs defaultValue="decode">
      <TabsList className="mb-6">
        <TabsTrigger value="decode">Decode / Inspect</TabsTrigger>
        <TabsTrigger value="generate">Generate</TabsTrigger>
      </TabsList>

      {/* ── DECODE TAB ─────────────────────────────────────────────────── */}
      <TabsContent value="decode" className="space-y-6">
        <div>
          <Label htmlFor="token-input" className="mb-2 block text-sm">
            JWT Token
          </Label>
          <MonacoEditor
            value={token}
            onChange={setToken}
            language="plaintext"
            height="120px"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="decode-secret" className="mb-1.5 block text-sm">
              Secret{' '}
              <span className="text-muted-foreground">(optional, for verification)</span>
            </Label>
            <Input
              id="decode-secret"
              type="password"
              value={decodeSecret}
              onChange={(e) => setDecodeSecret(e.target.value)}
              placeholder="HMAC secret…"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            onClick={handleDecode}
            disabled={!token.trim() || decodeMutation.isPending}
            className="gap-2"
          >
            {decodeMutation.isPending ? (
              <Spinner size="sm" />
            ) : (
              <Unlock className="h-4 w-4" />
            )}
            Decode
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setToken(EXAMPLE_TOKEN)
              setDecodeResult(null)
              decodeMutation.reset()
            }}
            className="gap-2"
          >
            <Sparkles className="h-4 w-4" />
            Load Example
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              setToken('')
              setDecodeResult(null)
              decodeMutation.reset()
            }}
            className="gap-2"
          >
            <Trash2 className="h-4 w-4" />
            Clear
          </Button>
        </div>

        {decodeMutation.isError && (
          <ErrorState
            error={decodeMutation.error}
            onRetry={handleDecode}
          />
        )}

        <AnimatePresence>
          {decodeResult && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {/* Validity badge */}
              <div className="flex flex-wrap gap-2">
                <Badge
                  variant={decodeResult.valid ? 'default' : 'destructive'}
                >
                  {decodeResult.valid ? '✓ Valid Signature' : '✗ Invalid / Unverified'}
                </Badge>
                {decodeResult.expires_at && (
                  <Badge variant="outline" className="text-xs">
                    Expires: {formatDate(decodeResult.expires_at)}
                  </Badge>
                )}
                {decodeResult.issued_at && (
                  <Badge variant="outline" className="text-xs">
                    Issued: {formatDate(decodeResult.issued_at)}
                  </Badge>
                )}
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <ResultCard
                  title="Header"
                  copyText={prettyJSON(decodeResult.header)}
                  downloadContent={prettyJSON(decodeResult.header)}
                  downloadFilename="header.json"
                >
                  <MonacoEditor
                    value={prettyJSON(decodeResult.header)}
                    language="json"
                    readOnly
                    height="180px"
                  />
                </ResultCard>

                <ResultCard
                  title="Payload"
                  copyText={prettyJSON(decodeResult.payload)}
                  downloadContent={prettyJSON(decodeResult.payload)}
                  downloadFilename="payload.json"
                >
                  <MonacoEditor
                    value={prettyJSON(decodeResult.payload)}
                    language="json"
                    readOnly
                    height="180px"
                  />
                </ResultCard>
              </div>

              <ResultCard title="Signature">
                <p className="break-all font-mono text-xs text-muted-foreground">
                  {decodeResult.signature}
                </p>
              </ResultCard>

              {decodeResult.error && (
                <ErrorState message={decodeResult.error} />
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {!decodeResult && !decodeMutation.isPending && !decodeMutation.isError && (
          <EmptyState
            title="No results yet"
            description="Paste a JWT token above and click Decode."
          />
        )}
      </TabsContent>

      {/* ── GENERATE TAB ───────────────────────────────────────────────── */}
      <TabsContent value="generate" className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="gen-secret" className="mb-1.5 block text-sm">
              Secret <span className="text-destructive">*</span>
            </Label>
            <Input
              id="gen-secret"
              type="password"
              value={secret}
              onChange={(e) => setSecret(e.target.value)}
              placeholder="HMAC-SHA256 secret…"
            />
          </div>
          <div>
            <Label htmlFor="expires-in" className="mb-1.5 block text-sm">
              Expires In (seconds)
            </Label>
            <Input
              id="expires-in"
              type="number"
              value={expiresIn}
              onChange={(e) => setExpiresIn(e.target.value)}
              placeholder="3600"
              min="1"
            />
          </div>
        </div>

        <div>
          <Label className="mb-2 block text-sm">
            Claims <span className="text-destructive">*</span>
          </Label>
          <MonacoEditor
            value={claims}
            onChange={setClaims}
            language="json"
            height="200px"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            onClick={handleGenerate}
            disabled={!secret || !claims || generateMutation.isPending}
            className="gap-2"
          >
            {generateMutation.isPending ? (
              <Spinner size="sm" />
            ) : (
              <KeyRound className="h-4 w-4" />
            )}
            Generate Token
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              setSecret('')
              setClaims(DEFAULT_CLAIMS)
              setExpiresIn('3600')
              setGenResult(null)
              generateMutation.reset()
            }}
            className="gap-2"
          >
            <Trash2 className="h-4 w-4" />
            Clear
          </Button>
        </div>

        {generateMutation.isError && (
          <ErrorState
            error={generateMutation.error}
            onRetry={handleGenerate}
          />
        )}

        <AnimatePresence>
          {genResult && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <ResultCard
                title="Generated Token"
                copyText={genResult.token}
                downloadContent={genResult.token}
                downloadFilename="token.jwt"
              >
                <p className="break-all font-mono text-xs text-foreground">
                  {genResult.token}
                </p>
              </ResultCard>
            </motion.div>
          )}
        </AnimatePresence>

        {!genResult && !generateMutation.isPending && !generateMutation.isError && (
          <EmptyState
            title="No token yet"
            description="Fill in the secret and claims, then click Generate Token."
          />
        )}
      </TabsContent>
    </Tabs>
  )
}
