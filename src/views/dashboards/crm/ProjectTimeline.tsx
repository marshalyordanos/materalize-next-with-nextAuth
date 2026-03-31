'use client'

// Next Imports
import dynamic from 'next/dynamic'

// MUI Imports
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid'
import { useTheme } from '@mui/material/styles'

// Third Party Imports
import type { ApexOptions } from 'apexcharts'

// Components Imports
import CustomAvatar from '@core/components/mui/Avatar'
import OptionMenu from '@core/components/option-menu'

// Styled Component Imports
const AppReactApexCharts = dynamic(() => import('@/libs/styles/AppReactApexCharts'))

const labels = ['Development Apps', 'UI Design', 'IOS Application', 'Web App Wireframing', 'Prototyping']

const series = [
  {
    data: [
      {
        x: 'Jaqueline',
        y: [
          new Date(`${new Date().getFullYear()}-02-01`).getTime(),
          new Date(`${new Date().getFullYear()}-05-02`).getTime()
        ]
      },
      {
        x: 'Janelle',
        y: [
          new Date(`${new Date().getFullYear()}-03-18`).getTime(),
          new Date(`${new Date().getFullYear()}-07-2`).getTime()
        ]
      },
      {
        x: 'Wellington',
        y: [
          new Date(`${new Date().getFullYear()}-03-10`).getTime(),
          new Date(`${new Date().getFullYear()}-06-2`).getTime()
        ]
      },
      {
        x: 'Blake',
        y: [
          new Date(`${new Date().getFullYear()}-02-14`).getTime(),
          new Date(`${new Date().getFullYear()}-08-1`).getTime()
        ]
      },
      {
        x: 'Quinn',
        y: [
          new Date(`${new Date().getFullYear()}-05-01`).getTime(),
          new Date(`${new Date().getFullYear()}-08-1`).getTime()
        ]
      }
    ]
  }
]

const ProjectTimeline = () => {
  // Hookss
  const theme = useTheme()

  const options: ApexOptions = {
    chart: {
      parentHeightOffset: 0,
      toolbar: { show: false }
    },
    tooltip: { enabled: false },
    plotOptions: {
      bar: {
        horizontal: true,
        borderRadius: 10,
        distributed: true,
        barHeight: 26
      }
    },
    stroke: {
      width: 2,
      colors: ['var(--mui-palette-background-paper)']
    },
    colors: [
      'var(--mui-palette-primary-main)',
      'var(--mui-palette-success-main)',
      'var(--mui-palette-secondary-main)',
      'var(--mui-palette-info-main)',
      'var(--mui-palette-warning-main)'
    ],
    dataLabels: {
      enabled: true,
      style: { fontSize: '0.8125rem', fontWeight: 500 },
      formatter: (val, opts) => labels[opts.dataPointIndex],
      offsetY: 5
    },
    states: {
      hover: {
        filter: { type: 'none' }
      },
      active: {
        filter: { type: 'none' }
      }
    },
    legend: { show: false },
    grid: {
      strokeDashArray: 6,
      borderColor: 'var(--mui-palette-divider)',
      xaxis: {
        lines: { show: true }
      },
      yaxis: {
        lines: { show: false }
      },
      padding: {
        top: -2,
        left: theme.direction === 'rtl' ? 7 : -10,
        right: -5,
        bottom: 10
      }
    },
    xaxis: {
      type: 'datetime',
      axisTicks: { show: false },
      axisBorder: { show: false },
      labels: {
        style: { colors: 'var(--mui-palette-text-disabled)', fontSize: '13px' },
        datetimeFormatter: {
          month: 'MMM'
        }
      }
    },
    yaxis: {
      labels: {
        show: true,
        align: theme.direction === 'rtl' ? 'right' : 'left',
        style: {
          fontSize: '0.8125rem',
          colors: 'var(--mui-palette-text-primary)'
        }
      }
    },
    responsive: [
      {
        breakpoint: 1024,
        options: {
          dataLabels: {
            style: { fontSize: '0.625rem' }
          }
        }
      }
    ]
  }

  return (
    <Card>
      <Grid container>
        <Grid size={{ xs: 12, sm: 8 }} className='max-sm:border-be sm:border-ie'>
          <CardHeader title='Project Timeline' subheader='Total 840 Task Completed' />
          <CardContent>
            <AppReactApexCharts height={315} width='100%' type='rangeBar' series={series} options={options} />
          </CardContent>
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }} className='flex flex-col'>
          <CardHeader
            title='Action Required / Alerts'
            subheader='4 Actions Required'
            action={<OptionMenu options={['Refresh', 'Update', 'Share']} />}
          />
          <CardContent className='flex grow flex-col justify-center gap-6'>
            <div className='flex items-center gap-3'>
              <CustomAvatar skin='light' color='primary' variant='rounded'>
                {/* Pending Ticketing Queue - envelope icon */}
                <svg width='24' height='24' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'>
                  <path
                    d='M3 6.75V17.25C3 18.4926 4.00736 19.5 5.25 19.5H18.75C19.9926 19.5 21 18.4926 21 17.25V6.75C21 5.50736 19.9926 4.5 18.75 4.5H5.25C4.00736 4.5 3 5.50736 3 6.75Z'
                    stroke='currentColor'
                    strokeWidth='1.5'
                  />
                  <path
                    d='M3 6.75L12 13.5L21 6.75'
                    stroke='currentColor'
                    strokeWidth='1.5'
                  />
                </svg>
              </CustomAvatar>
              <div className='flex flex-col gap-0.5'>
                <Typography color='text.primary' className='font-medium'>
                  Pending Ticketing Queue
                </Typography>
                <Typography variant='body2'>5 Unassigned</Typography>
              </div>
            </div>
            <div className='flex items-center gap-3'>
              <CustomAvatar skin='light' color='error' variant='rounded'>
                {/* Failed Transactions - warning/error icon */}
                <svg width='24' height='24' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'>
                  <circle
                    cx='12'
                    cy='12'
                    r='10'
                    stroke='currentColor'
                    strokeWidth='1.5'
                  />
                  <rect
                    x='11'
                    y='7'
                    width='2'
                    height='7'
                    rx='1'
                    fill='currentColor'
                  />
                  <rect
                    x='11'
                    y='16'
                    width='2'
                    height='2'
                    rx='1'
                    fill='currentColor'
                  />
                </svg>
              </CustomAvatar>
              <div className='flex flex-col gap-0.5'>
                <Typography color='text.primary' className='font-medium'>
                  Failed Transactions
                </Typography>
                <Typography variant='body2'>2 Alerts</Typography>
              </div>
            </div>
            <div className='flex items-center gap-3'>
              <CustomAvatar skin='light' color='secondary' variant='rounded'>
                {/* Cancelled Bookings - X in a box icon */}
                <svg width='24' height='24' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'>
                  <rect
                    x='4'
                    y='4'
                    width='16'
                    height='16'
                    rx='2'
                    stroke='currentColor'
                    strokeWidth='1.5'
                  />
                  <path
                    d='M9 9L15 15'
                    stroke='currentColor'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                  />
                  <path
                    d='M15 9L9 15'
                    stroke='currentColor'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                  />
                </svg>
              </CustomAvatar>
              <div className='flex flex-col gap-0.5'>
                <Typography color='text.primary' className='font-medium'>
                  Cancelled Bookings
                </Typography>
                <Typography variant='body2'>1 Today</Typography>
              </div>
            </div>
            <div className='flex items-center gap-3'>
              <CustomAvatar skin='light' color='info' variant='rounded'>
                {/* Pending Approvals - check with clock */}
                <svg width='24' height='24' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'>
                  <circle
                    cx='12'
                    cy='12'
                    r='9'
                    stroke='currentColor'
                    strokeWidth='1.5'
                  />
                  <path
                    d='M12 8V12L14.5 13.5'
                    stroke='currentColor'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                  />
                  <path
                    d='M17 11.5C17 14.5376 14.5376 17 11.5 17C9.01472 17 7 14.9853 7 12.5C7 11.1736 7.52333 9.99025 8.38197 9.16025'
                    stroke='currentColor'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                  />
                </svg>
              </CustomAvatar>
              <div className='flex flex-col gap-0.5'>
                <Typography color='text.primary' className='font-medium'>
                  Pending Approvals
                </Typography>
                <Typography variant='body2'>4 Requests</Typography>
              </div>
            </div>
          </CardContent>
        </Grid>
      </Grid>
    </Card>
  )
}

export default ProjectTimeline
