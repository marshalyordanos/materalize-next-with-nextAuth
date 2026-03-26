import type { Metadata } from '@/types/common/api'

export type AuthTokens = {
  tokenType: string
  roleType: string
  expiresIn: number
  accessToken: string
  refreshToken: string
}

export type AuthData = {
  isTwoFactorEnable: boolean
  tokens: AuthTokens
}

export type AuthResponse = {
  statusCode: number
  message: string
  metadata: Metadata
  data: AuthData
}

export type RefreshTokenResponse = {
  statusCode: number
  message: string
  metadata: Metadata
  data: AuthTokens
}
// Payload inside accessToken JWT
export type JwtPayload = {
  sub: string
  roleId?: string
  username?: string
  email?: string
  sessionId?: string
  deviceOwnershipId?: string
  loginAt?: string
  loginFrom?: string
  loginWith?: string
  iat?: number
  exp?: number
  aud?: string
  iss?: string
  jti?: string
  role?: string
  permissions?: unknown[]
}

