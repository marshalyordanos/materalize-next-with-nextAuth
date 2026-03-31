'use client'
// MUI Imports
import React, { useState } from 'react'
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import Typography from '@mui/material/Typography'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import ToggleButton from '@mui/material/ToggleButton'

// Third-party Imports
import classnames from 'classnames'

// Components Imports
import OptionMenu from '@core/components/option-menu'

// Styles Imports
import tableStyles from '@core/styles/table.module.css'

type DataType = {
  country: string
  sales: string
  trend: string
  trendNumber: string
}

const destinationsData: DataType[] = [
  {
    country: 'Addis Ababa → Dubai',
    sales: '36,120',
    trendNumber: '+18%',
    trend: 'up'
  },
  {
    country: 'Nairobi → London',
    sales: '28,450',
    trendNumber: '+12%',
    trend: 'up'
  },
  {
    country: 'Johannesburg → New York',
    sales: '21,300',
    trendNumber: '+7%',
    trend: 'up'
  },
  {
    country: 'Lagos → Istanbul',
    sales: '17,265',
    trendNumber: '+9%',
    trend: 'up'
  },
  {
    country: 'Cairo → Jeddah',
    sales: '14,870',
    trendNumber: '-5%',
    trend: 'down'
  },
  {
    country: 'Accra → Paris',
    sales: '10,290',
    trendNumber: '-2%',
    trend: 'down'
  }
]

// Dummy data for "Customer Locations" view
const customerLocationsData: DataType[] = [
  {
    country: 'Lagos, Nigeria',
    sales: '24,800',
    trendNumber: '+13%',
    trend: 'up'
  },
  {
    country: 'Addis Ababa, Ethiopia',
    sales: '20,220',
    trendNumber: '+9%',
    trend: 'up'
  },
  {
    country: 'Nairobi, Kenya',
    sales: '18,690',
    trendNumber: '+10%',
    trend: 'up'
  },
  {
    country: 'Cairo, Egypt',
    sales: '15,730',
    trendNumber: '-3%',
    trend: 'down'
  },
  {
    country: 'Accra, Ghana',
    sales: '12,680',
    trendNumber: '-1%',
    trend: 'down'
  },
  {
    country: 'Johannesburg, South Africa',
    sales: '9,340',
    trendNumber: '+4%',
    trend: 'up'
  }
]

const headlineMetrics = {
  destinations: {
    value: '$128,295',
    label: '+18%',
    chipColor: 'success',
    helper: 'Revenue from Top Destinations'
  },
  locations: {
    value: '$101,460',
    label: '+11%',
    chipColor: 'success',
    helper: 'Revenue from Customer Locations'
  }
}

const SalesInCountries = () => {
  const [view, setView] = useState<'destinations' | 'locations'>('destinations')

  const handleChange = (
    event: React.MouseEvent<HTMLElement>,
    newView: 'destinations' | 'locations' | null
  ) => {
    if (newView !== null) setView(newView)
  }

  const data = view === 'destinations' ? destinationsData : customerLocationsData
  const metrics = view === 'destinations' ? headlineMetrics.destinations : headlineMetrics.locations

  return (
    <Card>
      <CardHeader
        title={
          <div className='flex flex-col gap-1'>
            <Typography variant='h6'>
              {view === 'destinations' ? 'Top Destinations' : 'Customer Locations'}
            </Typography>
            <ToggleButtonGroup
              value={view}
              exclusive
              onChange={handleChange}
              aria-label='toggle destinations/locations'
              size='small'
              color='primary'
              sx={{
                background: theme => theme.palette.background.paper,
                borderRadius: 2,
                mt: 0.5,
                ml: -0.75,
              }}
            >
              <ToggleButton value='destinations' sx={{ px: 2 }}>
                Destinations
              </ToggleButton>
              <ToggleButton value='locations' sx={{ px: 2 }}>
                Customer Locations
              </ToggleButton>
            </ToggleButtonGroup>
          </div>
        }
        action={
          <OptionMenu options={['Last 7 Days', 'Last Week', 'Last Month', 'This Year', 'Last Year']} />
        }
      />
      <CardContent className='flex flex-col gap-11'>
        <div className='flex flex-col gap-1.5'>
          <div className='flex items-center gap-2'>
            <Typography variant='h1'>{metrics.value}</Typography>
            <Chip
              variant='tonal'
              color={metrics.chipColor as any}
              label={metrics.label}
              size='small'
            />
          </div>
          <Typography>{metrics.helper}</Typography>
        </div>
        <div>
          <table className={tableStyles.table}>
            <tbody>
              {data.map((row, index) => (
                <tr key={index} className='first:border-bs'>
                  <td className='!pis-0'>
                    <Typography color='text.primary'>{row.country}</Typography>
                  </td>
                  <td className='text-end'>
                    <Typography color='text.primary' className='font-medium'>
                      {row.sales}
                    </Typography>
                  </td>
                  <td className='!pie-0'>
                    <div className='flex gap-2 items-center justify-end !pie-0'>
                      <Typography color='text.primary' className='font-medium'>
                        {row.trendNumber}
                      </Typography>
                      <i
                        className={classnames(
                          row.trend === 'up' ? 'ri-arrow-up-s-line' : 'ri-arrow-down-s-line',
                          row.trend === 'up' ? 'text-success' : 'text-error'
                        )}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}

export default SalesInCountries
