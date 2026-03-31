// MUI Imports
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'

// Types Imports
import type { ThemeColor } from '@core/types'

// Components Imports
import OptionMenu from '@core/components/option-menu'
import CustomAvatar from '@core/components/mui/Avatar'

type DataType = {
  avatarSrc: string
  title: string
  subtitle: string
  chipLabel: string
  chipColor?: ThemeColor
}

// Vars
const data: DataType[] = [
  {
    avatarSrc: '/images/avatars/4.png',
    title: 'Lost Baggage Reported',
    subtitle: '21 Jul | 08:20',
    chipLabel: 'Complaint',
    chipColor: 'error'
  },
  {
    avatarSrc: '/images/avatars/5.png',
    title: 'Cabin Crew Politeness',
    subtitle: '22 Jul | 14:12',
    chipLabel: 'Feedback',
    chipColor: 'success'
  },
  {
    avatarSrc: '/images/avatars/3.png',
    title: 'Seat Comfort Issue',
    subtitle: '23 Jul | 17:03',
    chipLabel: 'Complaint',
    chipColor: 'error'
  },
  {
    avatarSrc: '/images/avatars/2.png',
    title: 'Food Quality Excellent',
    subtitle: '24 Jul | 09:25',
    chipLabel: 'Feedback',
    chipColor: 'success'
  },
  {
    avatarSrc: '/images/avatars/8.png',
    title: 'Delayed Flight Notice',
    subtitle: '24 Jul | 13:40',
    chipLabel: 'Complaint',
    chipColor: 'error'
  },
  {
    avatarSrc: '/images/avatars/7.png',
    title: 'Check-in Staff Appreciation',
    subtitle: '25 Jul | 08:55',
    chipLabel: 'Feedback',
    chipColor: 'success'
  }
]

const Transactions = () => {
  return (
    <Card>
      <CardHeader title='Recent Feedback & Complaints' action={<OptionMenu options={['Refresh', 'Share', 'Reschedule']} />} />
      <CardContent className='flex flex-col gap-6'>
        {data.map((item, index) => (
          <div key={index} className='flex items-center gap-4'>
            <CustomAvatar variant='rounded' src={item.avatarSrc} size={38} />
            <div className='flex justify-between items-center is-full flex-wrap gap-x-4 gap-y-2'>
              <div className='flex flex-col gap-0.5'>
                <Typography color='text.primary' className='font-medium'>
                  {item.title}
                </Typography>
                <div className='flex items-center gap-2'>
                  <i className='ri-calendar-line text-base text-textSecondary' />
                  <Typography variant='body2'>{item.subtitle}</Typography>
                </div>
              </div>
              <Chip label={item.chipLabel} color={item.chipColor} size='small' variant='tonal' />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

export default Transactions
