import type { DefaultSession } from 'next-auth'
import type { JWT } from 'next-auth/jwt'

declare module 'next-auth' {
  interface Session extends DefaultSession {
    accessToken?: string
    refreshToken?: string
    accessTokenExpiry?: number
    role?: string
    permissions?: unknown[]
    error?: string
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id?: string
    accessToken?: string
    refreshToken?: string
    accessTokenExpiry?: number
    role?: string
    permissions?: unknown[]
    user?: unknown
    error?: string
  }
}

export {}

