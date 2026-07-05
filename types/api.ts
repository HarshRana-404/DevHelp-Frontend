// Mirrors backend dto.APIResponse envelope
export interface APIResponse<T = unknown> {
  success: boolean
  request_id?: string
  data?: T
  error?: APIError
}

export interface APIError {
  code: string
  message: string
  details?: string
}

// ─── HTTP Inspector ──────────────────────────────────────────────────────────

export interface HTTPInspectorRequest {
  raw_http?: string
  curl_command?: string
}

export interface AuthInfo {
  type: string
  credentials: string
}

export interface HTTPInspectorResponse {
  method: string
  url: string
  path: string
  query_params: Record<string, string>
  headers: Record<string, string>
  cookies: Record<string, string>
  authorization: AuthInfo
  body: string
  content_type: string
  parsed_json?: unknown
  parsed_form?: Record<string, string>
}

// ─── cURL Converter ──────────────────────────────────────────────────────────

export interface CurlConverterRequest {
  curl_command: string
  languages?: string[]
}

export interface ParsedCurl {
  method: string
  url: string
  headers: Record<string, string>
  body?: string
}

export interface CurlConverterResponse {
  snippets: Record<string, string>
  json: ParsedCurl
}

// ─── JWT Toolkit ─────────────────────────────────────────────────────────────

export interface JWTGenerateRequest {
  secret: string
  claims: Record<string, unknown>
  expires_in_seconds?: number
}

export interface JWTDecodeRequest {
  token: string
  secret?: string
}

export interface JWTGenerateResponse {
  token: string
}

export interface JWTDecodeResponse {
  header: Record<string, unknown>
  payload: Record<string, unknown>
  signature: string
  issued_at?: string
  expires_at?: string
  not_before?: string
  valid: boolean
  error?: string
}

// ─── JSON Generator ──────────────────────────────────────────────────────────

export interface JSONGeneratorRequest {
  json: string
  root_name?: string
}

export interface JSONGeneratorResponse {
  go_struct: string
  typescript_interface: string
}
