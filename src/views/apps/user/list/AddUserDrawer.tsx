// React Imports
import { useState } from 'react'

// MUI Imports
import Button from '@mui/material/Button'
import Drawer from '@mui/material/Drawer'
import FormControl from '@mui/material/FormControl'
import IconButton from '@mui/material/IconButton'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import TextField from '@mui/material/TextField'
import FormHelperText from '@mui/material/FormHelperText'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'

// Third-party Imports
import { useForm, Controller } from 'react-hook-form'

// Types Imports
import { useCreateUser } from '@/api-request/user/useUsers'
import { useCountriesList } from '@/api-request/country/useCountries'
import { useRoles } from '@/api-request/roles/useRoles'

type Props = {
  open: boolean
  handleClose: () => void
  userData?: any[]
  setData: (data: any[]) => void
}

// The user creation payload: { email, roleId, name, countryId }
type AddUserFormType = {
  name: string
  email: string
  roleId: string
  countryId: string
}

const AddUserDrawer = (props: Props) => {
  // Props
  const { open, handleClose } = props
  const createUserMut = useCreateUser()
  const { data: countriesData, isLoading: isCountriesLoading } = useCountriesList({ page: 1, perPage: 100 })
  const { data: rolesData, isLoading: isRolesLoading } = useRoles()
  // Hooks
  const {
    control,
    reset: resetForm,
    handleSubmit,
    formState: { errors }
  } = useForm<AddUserFormType>({
    defaultValues: {
      name: '',
      email: '',
      roleId: '',
      countryId: ''
    }
  })

  // Derive roles from API
  const roleOptions =
    rolesData && Array.isArray(rolesData.data)
      ? rolesData.data.map((role: any) => ({
          id: role.id,
          label: role.name
        }))
      : []

  const onSubmit = (data: AddUserFormType) => {
    // Here our data matches the API spec:
    // { email, roleId, name, countryId }
    createUserMut.mutate(data)
    handleClose()
    resetForm()
  }

  const handleReset = () => {
    handleClose()
    resetForm()
  }

  // Get country loading/errors
  const countryList: { id: string; name: string }[] =
    countriesData && Array.isArray(countriesData.data)
      ? countriesData.data.map((c: any) => ({ id: c.id, name: c.name }))
      : []

  return (
    <Drawer
      open={open}
      anchor='right'
      variant='temporary'
      onClose={handleReset}
      ModalProps={{ keepMounted: true }}
      sx={{ '& .MuiDrawer-paper': { width: { xs: 300, sm: 400 } } }}
    >
      <div className='flex items-center justify-between pli-5 plb-4'>
        <Typography variant='h5'>Add New User</Typography>
        <IconButton size='small' onClick={handleReset}>
          <i className='ri-close-line text-2xl' />
        </IconButton>
      </div>
      <Divider />
      <div className='p-5'>
        <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-5'>
          {/* Name */}
          <Controller
            name='name'
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label='Full Name'
                placeholder='John Doe'
                error={!!errors.name}
                helperText={errors.name && 'This field is required.'}
              />
            )}
          />
          {/* Email */}
          <Controller
            name='email'
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                type='email'
                label='Email'
                placeholder='johndoe@gmail.com'
                error={!!errors.email}
                helperText={errors.email && 'This field is required.'}
              />
            )}
          />
          {/* Role */}
          <FormControl fullWidth error={!!errors.roleId} disabled={isRolesLoading}>
            <InputLabel id='role-select-label'>Select Role</InputLabel>
            <Controller
              name='roleId'
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <Select
                  {...field}
                  labelId='role-select-label'
                  label='Select Role'
                >
                  {isRolesLoading && (
                    <MenuItem value="" disabled>
                      Loading roles...
                    </MenuItem>
                  )}
                  {!isRolesLoading && roleOptions.length === 0 && (
                    <MenuItem value="" disabled>
                      No roles found
                    </MenuItem>
                  )}
                  {roleOptions.map(role => (
                    <MenuItem key={role.id} value={role.id}>
                      {role.label}
                    </MenuItem>
                  ))}
                </Select>
              )}
            />
            {errors.roleId && <FormHelperText>This field is required.</FormHelperText>}
          </FormControl>
          {/* Country */}
          <FormControl fullWidth error={!!errors.countryId} disabled={isCountriesLoading}>
            <InputLabel id='country-select-label'>Select Country</InputLabel>
            <Controller
              name='countryId'
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <Select
                  {...field}
                  labelId='country-select-label'
                  label='Select Country'
                >
                  {countryList.length === 0 && (
                    <MenuItem value="" disabled>
                      {isCountriesLoading ? 'Loading...' : 'No countries found'}
                    </MenuItem>
                  )}
                  {countryList.map(country => (
                    <MenuItem key={country.id} value={country.id}>
                      {country.name}
                    </MenuItem>
                  ))}
                </Select>
              )}
            />
            {errors.countryId && <FormHelperText>This field is required.</FormHelperText>}
          </FormControl>
          <div className='flex items-center gap-4'>
            <Button variant='contained' type='submit'>
              Submit
            </Button>
            <Button variant='outlined' color='error' type='reset' onClick={() => handleReset()}>
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </Drawer>
  )
}

export default AddUserDrawer
