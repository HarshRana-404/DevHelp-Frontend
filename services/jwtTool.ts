import api from './axios'
import type {
  APIResponse,
  JWTGenerateRequest,
  JWTDecodeRequest,
  JWTGenerateResponse,
  JWTDecodeResponse,
} from '@/types'

export async function generateJWT(
  payload: JWTGenerateRequest
): Promise<JWTGenerateResponse> {
  const { data } = await api.post<APIResponse<JWTGenerateResponse>>(
    '/jwt/generate',
    payload
  )
  if (!data.success || !data.data) {
    throw new Error(data.error?.message ?? 'Generation failed')
  }
  return data.data
}

export async function decodeJWT(
  payload: JWTDecodeRequest
): Promise<JWTDecodeResponse> {
  const { data } = await api.post<APIResponse<JWTDecodeResponse>>(
    '/jwt/decode',
    payload
  )
  if (!data.success || !data.data) {
    throw new Error(data.error?.message ?? 'Decode failed')
  }
  return data.data
}
