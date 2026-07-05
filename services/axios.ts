import axios from 'axios'

const api = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api/v1`,
  headers: { 'Content-Type': 'application/json' },
  // 30 s — generous enough for a cold-start spin-up
  timeout: 30000,
})

// Tag timeout and network errors so the UI can show a friendlier message
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (axios.isAxiosError(err)) {
      const isTimeout =
        err.code === 'ECONNABORTED' ||        // Axios timeout / aborted
        err.code === 'ERR_CANCELED' ||         // AbortController cancel
        (err.message ?? '').toLowerCase().includes('timeout') // fallback string match

      const isNetworkError =
        err.code === 'ERR_NETWORK' ||          // offline / DNS failure
        err.code === 'ERR_CONNECTION_REFUSED' ||
        !err.response                           // request sent, no response back

      if (isTimeout || isNetworkError) {
        err.message = '__WAKE_UP__'
      }
    }
    return Promise.reject(err)
  }
)

export default api
