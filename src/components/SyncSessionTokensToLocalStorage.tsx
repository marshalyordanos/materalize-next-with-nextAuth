'use client'

import { useSession } from 'next-auth/react'
import { useEffect } from 'react'

export default function SyncSessionTokensToLocalStorage() {
  const { data: session } = useSession()

  useEffect(() => {
    // Persist tokens for the axios auth interceptor.
    const accessToken = (session as any)?.accessToken as string | undefined
    const refreshToken = (session as any)?.refreshToken as string | undefined

    if (accessToken) window.localStorage.setItem('accessToken', accessToken)
    if (refreshToken) window.localStorage.setItem('refreshToken', refreshToken)
  }, [session])

  return null
}

