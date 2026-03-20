import type { Metadata } from '@/types/common/api'

export type TokenData = {
  tokenType: string
  roleType: string
  expiresIn: number
  accessToken: string
  refreshToken: string
}

export type AuthResponse = {
  statusCode: number
  message: string
  _metadata: Metadata
  data: TokenData
}

// Payload inside accessToken JWT
export type JwtPayload = {
  sub: string
  role?: string
  permissions?: unknown[]
}

