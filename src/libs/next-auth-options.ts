import type { AxiosResponse } from 'axios';
import type { NextAuthOptions, Session } from 'next-auth';
import type { JWT } from 'next-auth/jwt';
import type { AuthResponse, JwtPayload, RefreshTokenResponse } from '../types/auth/type';
import axios from 'axios';
import CredentialsProvider from 'next-auth/providers/credentials';
import { Env } from './Env';
import { parseApiError } from '@/utils/error.parse';

// Define the LOGIN_URL for the login endpoint
// Note: `Env.NEXT_PUBLIC_NEST_API_URL` already includes `/api/v1` (see `.env`).
const LOGIN_URL = `${Env.NEXT_PUBLIC_NEST_API_URL}/public/user/login/credential`;
const REFRESH_TOKEN_URL = `${Env.NEXT_PUBLIC_NEST_API_URL}/shared/auth/refresh`;

function decodeJwtPayload(token: string): JwtPayload | null {
  // JWT format: header.payload.signature
  const [, payload] = token.split('.');
  if (!payload) return null;

  // Convert base64url -> base64 and pad.
  const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64.padEnd(base64.length + (4 - (base64.length % 4)) % 4, '=');

  try {
    const json = Buffer.from(padded, 'base64').toString('utf-8');
    return JSON.parse(json) as JwtPayload;
  } catch {
    return null;
  }
}

// region Type Definitions
type User = {
  id: string;
  // roleType: string;
  accessToken: string;
  refreshToken: string;
  // Backend returns seconds; we'll convert to ms when building NextAuth expiry.
  accessTokenExpiry: number;
};
// endregion

// region Login With Credentials
async function loginWithCredentials(email: string, password: string, device2: string): Promise<User | null> {
  let device;

  try {
    device = JSON.parse(device2 || '{}');
  } catch {
    device = null;
  }
  console.log('loginWithCredentials',LOGIN_URL, device)
  // try {
  //   console.log('1111111111',LOGIN_URL, {
  //     email,
  //     password,
  //     from:"website",
  //     device,
  //   })
  //   const response: AxiosResponse<AuthResponse> = await axios.post(
  //     LOGIN_URL,
  //     {
  //       email,
  //       password,
  //       from:"website",
  //       device,
  //     },
  //     {
  //       headers: {
  //         'x-custom-lang': '',
  //         'x-api-key': Env.NEXT_PUBLIC_NEST_API_KEY,
  //         'Content-Type': 'application/json',
  //       },
  //       // timeout: 25000, // 10 seconds timeout
  //     },
  //   );

  //   console.log('response',response)
  //   if (response.status !== 200) {
  //     return null;
  //   }

  //   const loginInfo = response.data;
  //   console.log('loginInfo',loginInfo)
  //   const payload = decodeJwtPayload(loginInfo.data.tokens.accessToken);
  //   const userId = payload?.sub;
  //   if (!userId) return null;

  //   const user: User = {
  //     id: userId,
  //     // roleType: loginInfo.data.tokens.roleType,
  //     accessToken: loginInfo.data.tokens.accessToken,  
  //     refreshToken: loginInfo.data.tokens.refreshToken,
  //     accessTokenExpiry: loginInfo.data.tokens.expiresIn,
  //   };

  //   return user;
  // } catch (error) {
  //   console.log('errorwqwqwqwqwsasasd',error)
  //   console.error('error',error)
  //   throw new Error(JSON.stringify(parseApiError(error)));
  // }

  return {id:"123456",accessToken:"jkfldsfs",refreshToken:"asfdgdfs",accessTokenExpiry:1234}
}
// endregion

// region Refresh Access Token
// @todo Verify if this is working or not
async function refreshAccessToken(token: JWT): Promise<JWT> {
  try {
    console.log('refreshAccessToken',REFRESH_TOKEN_URL, token?.refreshToken)
    const response: AxiosResponse<RefreshTokenResponse> = await axios.post(
      REFRESH_TOKEN_URL,
      {},
      {
        headers: {
          'x-api-key': Env.NEXT_PUBLIC_NEST_API_KEY,
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token?.refreshToken}`,
        },
      },
    );

    console.log('response refreshAccessToken data',response.data)
    const refreshedTokens = response.data;

    if (response.status !== 200) {
      throw new Error('Failed to refresh token');
    }

    const payload = decodeJwtPayload(refreshedTokens.data.accessToken);
    const userId = payload?.sub;
    if (!userId) throw new Error('Failed to decode refresh token payload');

    return {
      ...token,
      id: userId,
      accessToken: refreshedTokens.data.accessToken,
      accessTokenExpiry: Date.now() + Math.round(Number(refreshedTokens.data.expiresIn) * 1000),
      refreshToken: refreshedTokens.data.refreshToken || token.refreshToken,
      user: {
        id: userId,
        accessToken: refreshedTokens.data.accessToken,
        refreshToken: refreshedTokens.data.refreshToken || token.refreshToken,
        accessTokenExpiry: refreshedTokens.data.expiresIn,
      },
    };
  } catch (error) {
    console.error('Refresh token error:', error);
    return {
      ...token,
      error: 'RefreshAccessTokenError',
    };
  }
}
// endregion

// region Auth Options
export const AUTH_OPTIONS: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      id: 'credentials',
      name: 'credentials',  
      type: 'credentials' as const,
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
        device: { label: 'Device', type: 'text' } // ✅ FIXED
      },
      async authorize(credentials: Record<string, string> | undefined): Promise<User | null> {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        return await loginWithCredentials(credentials.email, credentials.password, credentials.device);
      },
    }),
  ],
  session: {
    strategy: 'jwt' as const,
    maxAge: 30 * 24 * 60 * 60, // 30d - This value will determine the session duration on the browser if this time is exceeded, the browser will automatically remove the session even if the actual token expired or not. But currently it is matched with the server's duration.
  },
  pages: {
    signIn: '/login',
    signOut: '/logout',
    error: '/error',
  },
  callbacks: {
    async jwt({ token, user }) {
      const authUser = user as User | undefined;
    
      if (authUser) {
        const decoded = decodeJwtPayload(authUser.accessToken);
    
        return {
          ...token,
          id: authUser.id,
          accessToken: authUser.accessToken,
          accessTokenExpiry:
            Date.now() + Number(authUser.accessTokenExpiry) * 1000,
          refreshToken: authUser.refreshToken,
          role: decoded?.role ?? '',
          permissions: decoded?.permissions ?? [],
          user: authUser,
          error: undefined,
        };
      }
    
      const bufferTime = 60 * 1000;
    
      if (
        typeof token.accessTokenExpiry === 'number' &&
        Date.now() < token.accessTokenExpiry - bufferTime
      ) {
        return token;
      }
    
      console.log('🔥 refreshing token...');
      return await refreshAccessToken(token);
    },
    async session({ session, token }) {
      return {
        ...session,
        user: token.user as any,
        accessToken: token.accessToken as any,
        accessTokenExpiry: token.accessTokenExpiry as any, // Now a number
        role: token.role ?? '',
        permissions: token.permissions,
        error: token.error,
      } as Session
    },
    async signIn({ user }) {
      return !!(user as User | undefined)?.id
    },
  },
  secret: Env.NEXTAUTH_SECRET,
};
// endregion
