'use client'

import { useQuery } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'
import { useDispatch } from 'react-redux'
import { useEffect } from 'react'

import { api } from '@/api-request'
import { parseApiError } from '@/utils/error.parse'
import type { FrontendError } from '@/types/common/error/error.type'
import { setSharedProfile, clearSharedProfile } from '@/redux-store/slices/user'
import type { SharedUserProfileData as ReduxSharedUserProfileData } from '@/redux-store/slices/user'
import { SharedUserProfileData, SharedUserProfileResponse } from '@/types/profile'

/**
 * Types defining the structure of the shared user profile API response,
 * based on the provided response sample.
 */


// Helper function to map API SharedUserProfileData to Redux's SharedUserProfileData (identity mapping if identical)
const mapToReduxSharedUserProfileData = (
  data: SharedUserProfileData | null
): ReduxSharedUserProfileData | null => {
  // If the types are guaranteed to be structurally identical, this cast is safe.
  // Otherwise, implement a mapping here.
  return data as unknown as ReduxSharedUserProfileData | null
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
          headers: undefined,
        })
        return res.data
      } catch (err: unknown) {
        throw parseApiError(err)
      }
    },
  })

  useEffect(() => {
    console.log('query.data useSharedUserProfile',query.data)
    if (query.data) {
      dispatch(setSharedProfile(mapToReduxSharedUserProfileData(query.data.data ?? null)))
    }
  }, [query.data, dispatch])

  useEffect(() => {
    if (query.error) {
      dispatch(clearSharedProfile())
    }
  }, [query.error, dispatch])

  return query
}
