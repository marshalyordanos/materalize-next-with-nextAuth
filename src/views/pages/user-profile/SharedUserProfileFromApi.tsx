'use client'

import Alert from '@mui/material/Alert'
import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import { useSelector } from 'react-redux'

import { useSharedUserProfile } from '@/api-request/profile/useSharedUserProfile'
import type { FrontendError } from '@/types/common/error/error.type'
import type { RootState } from '@/redux-store'

export default function SharedUserProfileFromApi() {
  const { data, isLoading, error } = useSharedUserProfile()
  const sharedProfile = useSelector((state: RootState) => state.userReducer.sharedProfile)

  if (isLoading) {
    return (
      <div className='flex items-center gap-3 p-4'>
        <CircularProgress size={20} />
        <Typography variant='body2'>Loading profile from API...</Typography>
      </div>
    )
  }

  if (error) {
    const fe = error as FrontendError
    return (
      <div className='p-4'>
        <Alert severity='error'>{fe.userMessage}</Alert>
      </div>
    )
  }

  const profile :any= sharedProfile ?? data?.data ?? null
  if (!profile) return null

  return (
    <div className='p-4 flex flex-col gap-1'>
      <Typography variant='subtitle2'>API Profile (Shared)</Typography>
      <Typography variant='body2' className='text-muted'>
        {profile.date} ({profile.format})
      </Typography>
      <Typography variant='body2' className='text-muted'>
        timestamp: {profile.timestamp}
      </Typography>
    </div>
  )
}

