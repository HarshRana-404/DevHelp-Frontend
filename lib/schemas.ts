import { z } from 'zod'

export const httpInspectorSchema = z
  .object({
    raw_http: z.string().optional(),
    curl_command: z.string().optional(),
  })
  .refine((d) => d.raw_http || d.curl_command, {
    message: 'Provide either a raw HTTP request or a cURL command.',
  })

export const curlConverterSchema = z.object({
  curl_command: z.string().min(1, 'cURL command is required'),
  languages: z.array(z.string()).optional(),
})

export const jwtGenerateSchema = z.object({
  secret: z.string().min(1, 'Secret is required'),
  claims: z.string().min(1, 'Claims JSON is required'),
  expires_in_seconds: z.coerce.number().int().positive().optional(),
})

export const jwtDecodeSchema = z.object({
  token: z.string().min(1, 'Token is required'),
  secret: z.string().optional(),
})

export const jsonGeneratorSchema = z.object({
  json: z.string().min(1, 'JSON input is required'),
  root_name: z.string().optional(),
})

export type HTTPInspectorFormData = z.infer<typeof httpInspectorSchema>
export type CurlConverterFormData = z.infer<typeof curlConverterSchema>
export type JWTGenerateFormData = z.infer<typeof jwtGenerateSchema>
export type JWTDecodeFormData = z.infer<typeof jwtDecodeSchema>
export type JSONGeneratorFormData = z.infer<typeof jsonGeneratorSchema>
