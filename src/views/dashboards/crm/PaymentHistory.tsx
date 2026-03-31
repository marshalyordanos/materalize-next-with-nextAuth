'use client'

// MUI Imports
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import Typography from '@mui/material/Typography'
import Avatar from '@mui/material/Avatar'
import { useColorScheme } from '@mui/material/styles'

// Third-party Imports
import classnames from 'classnames'

// Types Imports
import type { SystemMode } from '@core/types'

// Components Imports
import OptionMenu from '@core/components/option-menu'

// Style Imports
import tableStyles from '@core/styles/table.module.css'

// Map to: Recent Transactions - bookings feed
type DataType = {
  date: string
  spend: string // now Total Amount
  balance: string // now Payment Status
  imgName: string // PaymentMethod icons
  cardType: string // Customer Name (for subtitle)
  cardNumber: string // PNR (e.g. 7L93NQ)
}

// Recent booking transactions
const data: DataType[] = [
  {
    spend: '$512.00',
    balance: 'Paid',
    cardType: 'Marshal Y.',
    cardNumber: '7L93NQ',
    imgName: 'visa',
    date: '05/Jan'
  },
  {
    spend: '$1,240.20',
    balance: 'Failed',
    cardType: 'Alison H.',
    cardNumber: 'N8Q1SI',
    imgName: 'mastercard',
    date: '09/Jan'
  },
  {
    spend: '$278.60',
    balance: 'Paid',
    cardType: 'Rajesh P.',
    cardNumber: '4LLD9Q',
    imgName: 'american-express',
    date: '21/Jan'
  },
  {
    spend: '$845.30',
    balance: 'Paid',
    cardType: 'Simone D.',
    cardNumber: '0JK77M',
    imgName: 'visa',
    date: '02/Feb'
  },
  {
    spend: '$369.90',
    balance: 'Paid',
    cardType: 'Ahmed S.',
    cardNumber: 'SI9KLP',
    imgName: 'mastercard',
    date: '10/Feb'
  },
  {
    spend: '$213.45',
    balance: 'Failed',
    cardType: 'Gladys B.',
    cardNumber: '7TQ44Z',
    imgName: 'visa',
    date: '18/Feb'
  }
]

const PaymentHistory = ({ serverMode }: { serverMode: SystemMode }) => {
  // Hooks
  const { mode } = useColorScheme()

  // Vars
  const _mode = (mode === 'system' ? serverMode : mode) || serverMode

  return (
    <Card>
      <CardHeader
        title='Recent Transactions'
        action={<OptionMenu options={['Last 28 Days', 'Last Month', 'Last Year']} />}
      />
      <div className='overflow-x-auto pbe-3'>
        <table className={tableStyles.table}>
          <thead className='uppercase'>
            <tr className='border-be'>
              <th className='bg-transparent bs-11 font-normal'>PNR</th>
              <th className='bg-transparent bs-11 text-center font-normal'>Date</th>
              <th className='bg-transparent bs-11 text-end font-normal'>Amount</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={index} className='border-0'>
                <td>
                  <div className='flex items-center gap-4'>
                    <Avatar
                      variant='rounded'
                      className={classnames('is-[50px] bs-[30px]', {
                        'bg-white': _mode === 'dark',
                        'bg-actionHover': _mode === 'light'
                      })}
                    >
                      <img width={30} alt={row.imgName} src={`/images/logos/${row.imgName}.png`} />
                    </Avatar>
                    <div className='flex flex-col'>
                      <Typography color='text.primary' className='font-medium'>
                        {row.cardNumber}
                      </Typography>
                      {/* Payment subtitle → Customer Name */}
                      <Typography variant='body2'>{row.cardType}</Typography>
                    </div>
                  </div>
                </td>
                <td className='text-center'>
                  {/* Date */}
                  <Typography variant='body2'>{row.date}</Typography>
                  {/* Payment Status below date */}
                  <Typography variant='body2' color={row.balance === 'Paid' ? 'success.main' : 'error.main'}>
                    {row.balance}
                  </Typography>
                </td>
                <td className='text-end'>
                  {/* Amount */}
                  <Typography color='text.primary' className='font-medium'>
                    {row.spend}
                  </Typography>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

export default PaymentHistory
