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

type DataProps = {
  image: string
  title: string
  subtitle: string
  visitors: string
  chipLabel: string
  chipColor: ThemeColor
}

// NOTE: Logos as icons for now, as per instruction. Data is mapped to airlines and revenue. 
const Data: DataProps[] = [
  {
    image: '/images/icons/ethiopian.svg', // Replace with airline logo icons
    title: 'Ethiopian Airlines',
    subtitle: 'Africa',
    visitors: '$42,580',
    chipLabel: '+18%',
    chipColor: 'success'
  },
  {
    image: '/images/icons/emirates.svg',
    title: 'Emirates',
    subtitle: 'Middle East',
    visitors: '$39,390',
    chipLabel: '+12%',
    chipColor: 'success'
  },
  {
    image: '/images/icons/turkish.svg',
    title: 'Turkish Airlines',
    subtitle: 'Europe',
    visitors: '$28,540',
    chipLabel: '+7%',
    chipColor: 'success'
  },
  {
    image: '/images/icons/kenya.svg',
    title: 'Kenya Airways',
    subtitle: 'Africa',
    visitors: '$21,985',
    chipLabel: '-5%',
    chipColor: 'error'
  }
]

const SocialNetworkVisits = () => {
  return (
    <Card>
      <CardHeader
        title='Top Performing Airlines'
        action={<OptionMenu options={['Last 7 Days', 'Last Week', 'Last Month', 'This Year', 'Last Year']} />}
      />
      <CardContent className='flex flex-col gap-6'>
        <div>
          <div className='flex items-center'>
            <Typography variant='h4'>$132,495</Typography>
            <i className='ri-arrow-up-s-line text-2xl text-success' />
            <Typography color='success.main'>62%</Typography>
          </div>
          <Typography>Total Generated Revenue</Typography>
        </div>
        <div className='flex flex-col gap-4 max-[1396px]:gap-6'>
          {Data.map((item, index) => (
            <div key={index} className='flex items-center gap-3'>
              <img src={item.image} width={34} height={34} />
              <div className='flex flex-wrap justify-between items-center gap-x-2 gap-y-1 is-full'>
                <div className='flex flex-col gap-0.5'>
                  <Typography className='font-medium' color='text.primary'>
                    {item.title}
                  </Typography>
                  <Typography>{item.subtitle}</Typography>
                </div>
                <div className='flex items-center gap-2'>
                  <Typography color='text.primary' className='font-medium'>
                    {item.visitors}
                  </Typography>
                  <Chip label={item.chipLabel} color={item.chipColor} variant='tonal' size='small' />
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export default SocialNetworkVisits
