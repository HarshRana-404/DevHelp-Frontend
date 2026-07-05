import api from './axios'
import type {
  APIResponse,
  CurlConverterRequest,
  CurlConverterResponse,
} from '@/types'

export async function convertCurl(
  payload: CurlConverterRequest
): Promise<CurlConverterResponse> {
  const { data } = await api.post<APIResponse<CurlConverterResponse>>(
    '/curl-converter',
    payload
  )
  if (!data.success || !data.data) {
    throw new Error(data.error?.message ?? 'Conversion failed')
  }
  return data.data
}

export async function fetchLanguages(): Promise<string[]> {
  const { data } = await api.get<APIResponse<string[]>>(
    '/curl-converter/languages'
  )
  if (!data.success || !data.data) return []
  return data.data
}
