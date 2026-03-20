// import type { AxiosInstance } from 'axios'

// // Attaches `Authorization: Bearer <accessToken>` from `localStorage`.
// // This is intended for client-side API calls (TanStack Query hooks/components).
// export function setupAxiosAuthInterceptor(api: AxiosInstance) {
//   api.interceptors.request.use(
//     config => {
//       if (typeof window === 'undefined') return config

//       const accessToken = window.localStorage.getItem('accessToken')
//       if (!accessToken) return config

//       // `config.headers` can be different shapes depending on axios version,
//       // so we keep it permissive.
//       config.headers = config.headers ?? {}
//       ;(config.headers as any).Authorization = `Bearer ${accessToken}`

//       return config
//     },
//     error => Promise.reject(error)
//   )
// }

// api-request/setupAxiosAuth.ts
import type { AxiosInstance } from 'axios';
import { getSession } from 'next-auth/react';

// Interceptor automatically injects fresh token
export function setupAxiosAuthInterceptor(api: AxiosInstance) {
  api.interceptors.request.use(async config => {
    const session = await getSession();
    const token = (session as any)?.accessToken;

    if (token) {
      config.headers = config.headers ?? {};
      (config.headers as any).Authorization = `Bearer ${token}`;
    }

    return config;
  });
}
