export type FrontendError = {
  originalError: unknown
  httpStatus: number | null
  apiStatusCode: number | null
  userMessage: string
  category:
    | 'AUTH_ERROR'
    | 'FORBIDDEN_ERROR'
    | 'VALIDATION_ERROR'
    | 'CONFLICT_ERROR'
    | 'RATE_LIMIT_ERROR'
    | 'SERVER_ERROR'
    | 'NETWORK_ERROR'
    | 'TIMEOUT_ERROR'
    | 'NOT_FOUND_ERROR'
    | 'UNKNOWN_ERROR'
  details?: Record<string, unknown>
}

