import api from './axios'
import type {
  APIResponse,
  HTTPInspectorRequest,
  HTTPInspectorResponse,
} from '@/types'

export async function inspectHTTP(
  payload: HTTPInspectorRequest
): Promise<HTTPInspectorResponse> {
  const { data } = await api.post<APIResponse<HTTPInspectorResponse>>(
    '/http-inspector',
    payload
  )
  if (!data.success || !data.data) {
    throw new Error(data.error?.message ?? 'Inspection failed')
  }
  return data.data
}
