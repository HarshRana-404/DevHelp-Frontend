import api from './axios'
import type {
  APIResponse,
  JSONGeneratorRequest,
  JSONGeneratorResponse,
} from '@/types'

export async function generateTypes(
  payload: JSONGeneratorRequest
): Promise<JSONGeneratorResponse> {
  const { data } = await api.post<APIResponse<JSONGeneratorResponse>>(
    '/json-generator',
    payload
  )
  if (!data.success || !data.data) {
    throw new Error(data.error?.message ?? 'Generation failed')
  }
  return data.data
}
