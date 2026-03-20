'use client'

import Alert from '@mui/material/Alert'
import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'

import { useSharedUserProfile } from '@/api-request/profile/auth/useSharedUserProfile'
import type { FrontendError } from '@/types/common/error/error.type'

export default function SharedUserProfileFromApi() {
  const { data, isLoading, error } = useSharedUserProfile()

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

  if (!data?.data) return null

  return (
    <div className='p-4 flex flex-col gap-1'>
      <Typography variant='subtitle2'>API Profile (Shared)</Typography>
      <Typography variant='body2' className='text-muted'>
        {data.data.date} ({data.data.format})
      </Typography>
      <Typography variant='body2' className='text-muted'>
        timestamp: {data.data.timestamp}
      </Typography>
    </div>
  )
}

