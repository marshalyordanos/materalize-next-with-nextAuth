'use client'

import { useQuery } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'
import { useDispatch } from 'react-redux'
import { useEffect } from 'react'

import { api } from '@/api-request'
import { parseApiError } from '@/utils/error.parse'
import type { FrontendError } from '@/types/common/error/error.type'
import { setSharedProfile, clearSharedProfile } from '@/redux-store/slices/user'

export type SharedUserProfileData = {
  date?: string
  format?: string
  timestamp?: number
}

export type SharedUserProfileResponse = {
  statusCode: number
  message: string
  _metadata?: unknown
  data?: SharedUserProfileData
}

export const useSharedUserProfile = () => {
  const dispatch = useDispatch()
  const { data: session, status } = useSession()

  const accessToken = (session as any)?.accessToken as string | undefined

  const query = useQuery<SharedUserProfileResponse, FrontendError>({
    queryKey: ['shared-user-profile'],
    enabled: status === 'authenticated' && !!accessToken,
    retry: false,
    staleTime: 60_000,
    queryFn: async () => {
      try {
        const res = await api.get<SharedUserProfileResponse>('/shared/user/profile', {
          // Authorization header is attached by `setupAxiosAuthInterceptor` (endpoint-specific).
          headers: undefined,
        })
        return res.data
      } catch (err: unknown) {
        throw parseApiError(err)
      }
    },
  })

  useEffect(() => {
    if (query.data) {
      dispatch(setSharedProfile(query.data.data ?? null))
    }
  }, [query.data, dispatch])

  useEffect(() => {
    if (query.error) {
      dispatch(clearSharedProfile())
    }
  }, [query.error, dispatch])

  return query
}

