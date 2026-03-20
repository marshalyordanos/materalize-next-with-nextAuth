import axios from 'axios'
import { Env } from '@/libs/Env'
import { setupAxiosAuthInterceptor } from '@/api-request/setupAxiosAuth'

// Shared axios instance for talking to your NestJS API.
// Base URL already includes `/api/v1` (see `.env`).
export const api = axios.create({
  baseURL: Env.NEXT_PUBLIC_NEST_API_URL,
  headers: {
    'x-api-key': Env.NEXT_PUBLIC_NEST_API_KEY,
    'Content-Type': 'application/json',
  },
})

setupAxiosAuthInterceptor(api)

export default api

