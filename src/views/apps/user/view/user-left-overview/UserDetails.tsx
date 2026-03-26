// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import Button from '@mui/material/Button'
import type { ButtonProps } from '@mui/material/Button'

// Type Imports
import type { ThemeColor } from '@core/types'

// Component Imports
import EditUserInfo from '@components/dialogs/edit-user-info'
import ConfirmationDialog from '@components/dialogs/confirmation-dialog'
import OpenDialogOnElementClick from '@components/dialogs/OpenDialogOnElementClick'
import CustomAvatar from '@core/components/mui/Avatar'
import { UserDetailsType } from '@/types/user'

const UserDetails = ({ userData }: { userData?: UserDetailsType }) => {
  const buttonProps = (children: string, color: ThemeColor, variant: ButtonProps['variant']): ButtonProps => ({
    children,
    color,
    variant
  })

  // Helper for "Yes"/"No" for boolean
  const boolDisplay = (v?: boolean) => (v ? 'Yes' : 'No')

  return (
    <>
      <Card>
        <CardContent className='flex flex-col pbs-12 gap-6'>
          <div className='flex flex-col gap-6'>
            <div className='flex flex-col items-center justify-center gap-4'>
              <CustomAvatar
                alt='user-profile'
                src={userData?.photo ?? '/images/avatars/1.png'}
                variant='rounded'
                className='rounded-lg'
                size={120}
              />
              <Typography variant='h5'>{userData ? userData.name : ''}</Typography>
              <Chip
                label={userData?.role?.name ? userData.role.name.charAt(0).toUpperCase() + userData.role.name.slice(1) : ''}
                variant='tonal'
                color='error'
                size='small'
              />
            </div>
            <div className='flex items-center justify-around flex-wrap gap-4'>
              <div className='flex items-center gap-4'>
                <CustomAvatar variant='rounded' color='primary' skin='light'>
                  <i className='ri-check-line' />
                </CustomAvatar>
                <div>
                  <Typography variant='h5'>1.23k</Typography>
                  <Typography>Task Done</Typography>
                </div>
              </div>
              <div className='flex items-center gap-4'>
                <CustomAvatar variant='rounded' color='primary' skin='light'>
                  <i className='ri-briefcase-line' />
                </CustomAvatar>
                <div>
                  <Typography variant='h5'>568</Typography>
                  <Typography>Project Done</Typography>
                </div>
              </div>
            </div>
          </div>
          <div>
            <Typography variant='h5'>Details</Typography>
            <Divider className='mlb-4' />
            <div className='flex flex-col gap-2'>

              <div className='flex items-center flex-wrap gap-x-1.5'>
                <Typography color='text.primary' className='font-medium'>
                  Username:
                </Typography>
                <Typography>{userData?.username ?? ''}</Typography>
              </div>

              <div className='flex items-center flex-wrap gap-x-1.5'>
                <Typography color='text.primary' className='font-medium'>
                  Billing Email:
                </Typography>
                <Typography>{userData?.email ?? ''}</Typography>
              </div>

              <div className='flex items-center flex-wrap gap-x-1.5'>
                <Typography color='text.primary' className='font-medium'>
                  Status:
                </Typography>
                <Typography>{userData?.status ?? ''}</Typography>
              </div>

              <div className='flex items-center flex-wrap gap-x-1.5'>
                <Typography color='text.primary' className='font-medium'>
                  Role:
                </Typography>
                <Typography>{userData?.role?.name ? userData.role.name.charAt(0).toUpperCase() + userData.role.name.slice(1) : ''}</Typography>
              </div>

              {/* ADDED FIELDS from userData object, replacing country, taxid, language, contact */}
              <div className='flex items-center flex-wrap gap-x-1.5'>
                <Typography color='text.primary' className='font-medium'>
                  Sign Up At:
                </Typography>
                <Typography>
                  {userData?.signUpAt ? new Date(userData.signUpAt).toLocaleDateString() : ''}
                </Typography>
              </div>

              <div className='flex items-center flex-wrap gap-x-1.5'>
                <Typography color='text.primary' className='font-medium'>
                  Is Verified:
                </Typography>
                <Typography>
                  {userData ? boolDisplay(userData.isVerified) : ''}
                </Typography>
              </div>

              <div className='flex items-center flex-wrap gap-x-1.5'>
                <Typography color='text.primary' className='font-medium'>
                  Sign Up From:
                </Typography>
                <Typography>
                  {userData?.signUpFrom ?? ''}
                </Typography>
              </div>

              <div className='flex items-center flex-wrap gap-x-1.5'>
                <Typography color='text.primary' className='font-medium'>
                  Two Factor Enabled:
                </Typography>
                <Typography>
                  {userData?.twoFactor ? boolDisplay(userData.twoFactor.enabled) : ''}
                </Typography>
              </div>

              <div className='flex items-center flex-wrap gap-x-1.5'>
                <Typography color='text.primary' className='font-medium'>
                  Terms of Service Accepted:
                </Typography>
                <Typography>
                  {userData?.termPolicy ? boolDisplay(userData.termPolicy.termsOfService) : ''}
                </Typography>
              </div>
              {/* END ADDED FIELDS */}

            </div>
          </div>
          <div className='flex gap-4 justify-center'>
            <OpenDialogOnElementClick
              element={Button}
              elementProps={buttonProps('Edit', 'primary', 'contained')}
              dialog={EditUserInfo}
              dialogProps={{ data: userData }}
            />
            <OpenDialogOnElementClick
              element={Button}
              elementProps={buttonProps('Suspend', 'error', 'outlined')}
              dialog={ConfirmationDialog}
              dialogProps={{ type: 'suspend-account' }}
            />
          </div>
        </CardContent>
      </Card>
    </>
  )
}

export default UserDetails
