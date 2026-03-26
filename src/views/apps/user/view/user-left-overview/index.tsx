'use client'
// MUI Imports
import Grid from '@mui/material/Grid'

// Component Imports
import UserDetails from './UserDetails'
import UserPlan from './UserPlan'
import { useParams } from 'next/navigation'
import { useUsersDetails } from '@/api-request/user/useUsers'

const UserLeftOverview = () => {
  const { view } = useParams()
  console.log(view,'view')
  const { data: userData } = useUsersDetails(view as string)
  return (
    <Grid container spacing={6}>
      <Grid size={{ xs: 12 }}>
        <UserDetails userData={userData?.data} />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <UserPlan />
      </Grid>
    </Grid>
  )
}

export default UserLeftOverview
