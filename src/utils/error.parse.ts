import type { FrontendError } from '@/types/common/error/error.type'
import type { AxiosError } from 'axios'
import { ApiResponseSchema } from '@/validation/global/global.validation'
import { parse as valibotParse } from 'valibot'

type MaybeAxiosError = AxiosError & {
  code?: string
  message?: string
}

export function parseApiError(error: unknown): FrontendError {
  let httpStatus: number | null = null
  let apiStatusCode: number | null = null
  let userMessage = 'An unexpected error occurred. Please try again.'
  let category: FrontendError['category'] = 'UNKNOWN_ERROR'
  let details: Record<string, unknown> | undefined

  const axiosError = error as MaybeAxiosError | undefined

  if (axiosError?.response) {
    httpStatus = axiosError.response.status ?? null
    const responseData = axiosError.response.data

    if (responseData) {
      try {
        const parsed = valibotParse(ApiResponseSchema, responseData)
        apiStatusCode = parsed.statusCode ?? null
        userMessage = parsed.message

        if (httpStatus === 400) {
          category = parsed.errors ? 'VALIDATION_ERROR' : 'UNKNOWN_ERROR'
          details = parsed.errors
          return {
            originalError: error,
            httpStatus,
            apiStatusCode,
            userMessage,
            category,
            details,
          }
        }

        switch (httpStatus) {
          case 401:
            category = 'AUTH_ERROR'
            break
          case 403:
            category = 'FORBIDDEN_ERROR'
            break
          case 404:
            category = 'NOT_FOUND_ERROR'
            break
          case 409:
            category = 'CONFLICT_ERROR'
            break
          case 429:
            category = 'RATE_LIMIT_ERROR'
            break
          case 500:
          case 502:
          case 503:
          case 504:
            category = 'SERVER_ERROR'
            break
          case 501:
          case 508:
            category = 'SERVER_ERROR'
            break
          default:
            category = 'UNKNOWN_ERROR'
        }
      } catch {
        category = 'UNKNOWN_ERROR'
      }
    }
  } else if ((axiosError as any)?.code === 'ECONNABORTED') {
    category = 'TIMEOUT_ERROR'
    userMessage = 'Request timed out. Please try again.'
  } else if ((axiosError as any)?.message?.includes('Network Error')) {
    category = 'NETWORK_ERROR'
    userMessage = 'Unable to connect. Please check your internet connection.'
  }

  return {
    originalError: error,
    httpStatus,
    apiStatusCode,
    userMessage,
    category,
    details,
  }
}

