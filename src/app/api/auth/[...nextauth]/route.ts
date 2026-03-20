// Third-party Imports
import NextAuth from 'next-auth'

// Lib Imports
import { AUTH_OPTIONS } from '@/libs/next-auth-options'

/*
 * As we do not have backend server, the refresh token feature has not been incorporated into the template.
 * Please refer https://next-auth.js.org/tutorials/refresh-token-rotation link for a reference.
 */

const handler = NextAuth(AUTH_OPTIONS)

export { handler as GET, handler as POST }
