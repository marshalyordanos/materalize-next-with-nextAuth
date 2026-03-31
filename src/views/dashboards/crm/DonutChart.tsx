'use client'

// Next Imports
import dynamic from 'next/dynamic'

// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import { useTheme } from '@mui/material/styles'

// Third-party Imports
import type { ApexOptions } from 'apexcharts'

// Styled Component Imports
const AppReactApexCharts = dynamic(() => import('@/libs/styles/AppReactApexCharts'))

// Vars
// Usage: Show the percentage of Successful Bookings (green), Canceled Bookings (red), versus Total Flight Searches (gray).
// Example Data: 460 successful bookings, 90 canceled bookings, 1200 total searches -> 
// Successful: 460, Canceled: 90, Unconverted Searches: 1200-(460+90)=650
const successfulBookings = 460
const canceledBookings = 90
const totalSearches = 1200
const unconverted = totalSearches - (successfulBookings + canceledBookings)

const series = [
  ((successfulBookings / totalSearches) * 100).toFixed(1), // Success Percentage
  ((canceledBookings / totalSearches) * 100).toFixed(1),   // Canceled Percentage
  ((unconverted / totalSearches) * 100).toFixed(1)         // Unconverted Percentage
]

const DonutChart = () => {
  // Hooks
  const theme = useTheme()

  const options: ApexOptions = {
    legend: { show: false },
    stroke: { width: 5, colors: ['var(--mui-palette-background-paper)'] },
    grid: {
      padding: {
        top: 10,
        left: 0,
        right: 0,
        bottom: 13
      }
    },
    colors: [
      'var(--mui-palette-success-main)',   // Successful Bookings (green)
      'var(--mui-palette-error-main)',     // Canceled Bookings (red)
      'var(--mui-palette-secondary-main)'  // Unconverted Searches (gray)
    ],
    labels: [
      'Successful Bookings',
      'Canceled Bookings',
      'Other Searches'
    ],
    tooltip: {
      y: { formatter: (val: number) => `${val}%` }
    },
    dataLabels: {
      enabled: false
    },
    states: {
      hover: {
        filter: { type: 'none' }
      },
      active: {
        filter: { type: 'none' }
      }
    },
    plotOptions: {
      pie: {
        donut: {
          size: '70%',
          labels: {
            show: true,
            name: { show: false },
            total: {
              label: '',
              show: true,
              fontWeight: 600,
              fontSize: '1rem',
              color: 'var(--mui-palette-text-secondary)',
              formatter: val => (typeof val === 'string' ? `${val}%` : '12%')
            },
            value: {
              offsetY: 6,
              fontWeight: 600,
              fontSize: '0.9375rem',
              formatter: val => `${val}%`,
              color: 'var(--mui-palette-text-primary)'
            }
          }
        }
      }
    },
    responsive: [
      {
        breakpoint: 1309,
        options: {
          plotOptions: {
            pie: {
              offsetY: 20
            }
          }
        }
      },
      {
        breakpoint: 900,
        options: {
          plotOptions: {
            pie: {
              offsetY: 0
            }
          }
        }
      },
      {
        breakpoint: theme.breakpoints.values.sm,
        options: {
          chart: {
            height: 165
          }
        }
      }
    ]
  }

  // Show main ratio in the header (conversion rate)
  const conversionRate = ((successfulBookings / totalSearches) * 100).toFixed(1)

  return (
    <Card className='bs-full'>
      <CardContent className='pbe-0'>
        <div className='flex flex-wrap items-center gap-1'>
          <Typography variant='h5'>{conversionRate}%</Typography>
          {/* <Typography color='success.main'>Booking Conversion</Typography> */}
        </div>
        <Typography variant='subtitle1'>Booking Conversion</Typography>
        <AppReactApexCharts
          type='donut'
          height={127}
          width='100%'
          options={options}
          // Series must be numbers, not strings
          series={series.map(val => Number(val))}
        />
      </CardContent>
    </Card>
  )
}

export default DonutChart
