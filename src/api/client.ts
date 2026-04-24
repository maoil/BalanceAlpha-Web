import axios from 'axios'

export interface ApiResponse<T> {
  data: T
  meta?: Record<string, unknown>
}

export interface ApiErrorPayload {
  error: {
    code: string
    message: string
  }
}

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.error?.message ||
      error.message ||
      'Request failed'
    return Promise.reject(new Error(message))
  },
)

