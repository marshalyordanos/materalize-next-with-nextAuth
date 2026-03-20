export const Env = {
  // Auth / NextAuth
  NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET ?? '',

  // NestJS API (already includes `/api/v1` in this project .env)
  NEXT_PUBLIC_NEST_API_URL: process.env.NEXT_PUBLIC_NEST_API_URL ?? '',
  NEXT_PUBLIC_NEST_API_KEY: process.env.NEXT_PUBLIC_NEST_API_KEY ?? '',
} as const

