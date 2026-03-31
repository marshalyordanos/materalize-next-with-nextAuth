'use client'

// MUI Imports
import Card from '@mui/material/Card'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'
import { useTheme } from '@mui/material/styles'

// React Imports
import { useState, useEffect } from 'react'

// Third-party Components
import classnames from 'classnames'

const dailySummaries = [
  {
    label: 'Platform Gross Revenue',
    value: '500k Br.',
    subtext: '',
    buttonLabel: 'View Revenue'
  },
  {
    label: 'Highest Selling Airline Today',
    value: 'Ethiopian Airlines',
    subtext: '',
    buttonLabel: 'View Airline Stats'
  }
]

const Award = () => {
  // Hooks
  const theme = useTheme()
  const [currentSummary, setCurrentSummary] = useState(0)

  // Alternate summary every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSummary(prev => (prev + 1) % dailySummaries.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  return (
    <Card className='relative bs-full'>
      <CardContent>
        <div className='flex flex-col items-start gap-2.5'>
          <div className='flex flex-col'>
            <Typography variant='h5'>
              Daily Highlight <span className='font-bold'>✈️</span>
            </Typography>
            <Typography variant='subtitle1'>
              {dailySummaries[currentSummary].label}
            </Typography>
          </div>
          <div className='flex flex-col'>
            <Typography variant='h5' color='primary.main'>
              {dailySummaries[currentSummary].value}
            </Typography>
            <Typography>
              {dailySummaries[currentSummary].subtext}
            </Typography>
          </div>
          <Button size='small' variant='contained'>
            {dailySummaries[currentSummary].buttonLabel}
          </Button>
        </div>
        <img
          src='/images/cards/trophy.png'
          className={classnames('is-[106px] absolute block-end-0 inline-end-5', {
            'scale-x-[-1]': theme.direction === 'rtl'
          })}
        />
      </CardContent>
    </Card>
  )
}

export default Award
