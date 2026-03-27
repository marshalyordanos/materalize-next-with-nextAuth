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
// import type { AxiosInstance } from 'axios';
// import { getSession } from 'next-auth/react';

// // Interceptor automatically injects fresh token
// export function setupAxiosAuthInterceptor(api: AxiosInstance) {
//   api.interceptors.request.use(async config => {
//     const session = await getSession();
//     const token = (session as any)?.accessToken;

//     if (token) {
//       config.headers = config.headers ?? {};
//       (config.headers as any).Authorization = `Bearer ${token}`;
//     }

//     return config;
//   });

  
// }




// api-request/setupAxiosAuth.ts
import axios, { type AxiosError, type AxiosInstance } from 'axios';
import { Env } from '@/libs/Env';

let isRefreshing = false;
let failedQueue: any[] = [];
const REFRESH_TOKEN_URL = `${Env.NEXT_PUBLIC_NEST_API_URL}/shared/user/refresh`;
let currentAccessToken: string | null = null;
let currentRefreshToken: string | null = null;
let sessionLoaded = false;

function processQueue(error: any, token: string | null = null) {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
}

function clearAuthCache() {
  currentAccessToken = null;
  currentRefreshToken = null;
  sessionLoaded = false;
}

async function clearSessionAndLogout() {
  clearAuthCache();

  if (typeof window === 'undefined') return;

  try {
    const csrf = await fetch('/api/auth/csrf').then(res => res.json());
    await fetch('/api/auth/signout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        csrfToken: csrf?.csrfToken ?? '',
        callbackUrl: '/login',
      }).toString(),
    });
  } catch {
    // Fallback below handles navigation even if signout request fails.
  }

  window.location.href = '/login';
}

async function ensureSessionTokens() {
  if (sessionLoaded && currentAccessToken) return;

  const session = await fetch('/api/auth/session').then(res => res.json());
  currentAccessToken = session?.accessToken ?? session?.user?.accessToken ?? null;
  currentRefreshToken = session?.refreshToken ?? session?.user?.refreshToken ?? null;
  sessionLoaded = true;
}

export function setupAxiosAuthInterceptor(api: AxiosInstance) {
  // REQUEST
  api.interceptors.request.use(async config => {
    await ensureSessionTokens();
    const token = currentAccessToken;

    if (token) {
      config.headers = config.headers ?? {};
      (config.headers as any).Authorization = `Bearer ${token}`;
    }

    return config;
  });

  // RESPONSE
  api.interceptors.response.use(
    res => res,
    async (error: AxiosError) => {
      const originalRequest: any = error.config;
      const responseData = (error.response?.data as any) ?? {};
      const requestUrl = String(originalRequest?.url ?? '');

      // ❌ prevent infinite loop
      if (!originalRequest || originalRequest._retry) {
        return Promise.reject(error);
      }

      // Do not try to refresh if refresh endpoint itself fails.
      if (requestUrl.includes('/shared/auth/refresh')) {
        return Promise.reject(error);
      }

      const isUnauthorized =
        error.response?.status === 401 ||
        error.response?.status === 402 ||
        (error.response?.data as any)?.message ===
          'The access token is unauthorized.' ||
        responseData?.statusCode === 5000;

      if (!isUnauthorized) {
        return Promise.reject(error);
      }

      // mark retry
      originalRequest._retry = true;

      // 🔁 if already refreshing → queue requests
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({
            resolve: (token: string) => {
              originalRequest.headers = originalRequest.headers ?? {};
              originalRequest.headers.Authorization = `Bearer ${token}`;
              resolve(api(originalRequest));
            },
            reject: (err: any) => reject(err),
          });
        });
      }

      isRefreshing = true;

      try {
        if (!currentRefreshToken) {
          await ensureSessionTokens();
        }
        const refreshToken = currentRefreshToken;

        if (!refreshToken) {
          throw new Error('No refresh token available');
        }

        const refreshResponse = await axios.post(
          REFRESH_TOKEN_URL,
          {},
          {
            headers: {
              'x-api-key': Env.NEXT_PUBLIC_NEST_API_KEY,
              'Content-Type': 'application/json',
              Authorization: `Bearer ${refreshToken}`,
            },
          }
        );

        const newToken = refreshResponse.data?.data?.accessToken as string | undefined;
        const newRefreshToken = (refreshResponse.data?.data?.refreshToken as string | undefined) ?? refreshToken;

        if (newToken) {
          currentAccessToken = newToken;
          currentRefreshToken = newRefreshToken;
        }

        processQueue(null, newToken ?? null);
        isRefreshing = false;

        if (newToken) {
          originalRequest.headers = originalRequest.headers ?? {};
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return api(originalRequest);
        }

        throw new Error('No new token');
      } catch (err) {
        const refreshError = err as AxiosError;
        const refreshStatus = refreshError.response?.status;
        const refreshData = (refreshError.response?.data as any) ?? {};
        const refreshMessage = String(refreshData?.message ?? '');
        const refreshStatusCode = Number(refreshData?.statusCode ?? 0);
        const refreshSessionMissing =
        
          refreshStatus === 401 ||
          refreshStatusCode === 5070 ||
          refreshMessage.includes("couldn't find the session");
// refreshStatus===404 ||
        console.log('refreshSessionMissing',refreshStatus,refreshSessionMissing)
        processQueue(err, null);
        isRefreshing = false;

        if (refreshSessionMissing) {
          await clearSessionAndLogout();
        } else if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }

        return Promise.reject(err);
      }
    }
  );
}
