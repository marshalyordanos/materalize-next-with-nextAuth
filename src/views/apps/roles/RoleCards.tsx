'use client'

// MUI Imports
import { api } from '@/api-request'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import AvatarGroup from '@mui/material/AvatarGroup'
import IconButton from '@mui/material/IconButton'
import Button from '@mui/material/Button'
import Pagination from '@mui/material/Pagination'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import type { TypographyProps } from '@mui/material/Typography'
import type { CardProps } from '@mui/material/Card'

// Component Imports
import RoleDialog from '@components/dialogs/role-dialog'
import OpenDialogOnElementClick from '@components/dialogs/OpenDialogOnElementClick'
import Link from '@components/Link'
import CustomAvatar from '@core/components/mui/Avatar'
import { useRoles } from '@/api-request/roles/useRoles'
import { useState } from 'react'
import { toast } from 'react-toastify'

const AVATAR_IMAGES = [
  '1.png', '2.png', '3.png', '4.png', '5.png',
  '6.png', '7.png', '8.png', '9.png', '10.png'
]

const getAvatarSrcs = (count: number) => {
  // Just generate some avatars for display, since the API does not provide avatars
  return Array.from({ length: Math.min(count, AVATAR_IMAGES.length) }, (_, i) => AVATAR_IMAGES[i])
}

const RoleCards = () => {
  const { data: roles, refetch } = useRoles()
  const [page, setPage] = useState(1)
  const rolesData = roles?.data || []

  // State for 3-dot menu
  const [menuAnchorEl, setMenuAnchorEl] = useState<null | HTMLElement>(null)
  const [activeMenuRoleId, setActiveMenuRoleId] = useState<string | null>(null)

  // State for deletion confirmation dialog
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [roleToDelete, setRoleToDelete] = useState<any>(null)

  // Pagination setup
  const pageSize = 5
  const pageCount = Math.ceil(rolesData.length / pageSize) || 1
  const paginatedRoles = rolesData.slice((page - 1) * pageSize, page * pageSize)

  // Handlers
  const handlePageChange = (_event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value)
  }

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, roleId: string) => {
    setActiveMenuRoleId(roleId)
    setMenuAnchorEl(event.currentTarget)
  }
  const handleMenuClose = () => {
    setActiveMenuRoleId(null)
    setMenuAnchorEl(null)
  }

  // Delete role (uses DELETE method to /admin/role/delete/{roleId})
  const handleDelete = (role: any) => {
    setRoleToDelete(role)
    setDeleteDialogOpen(true)
    handleMenuClose()
  }

  const confirmDelete = async () => {
    if (roleToDelete?._id) {
      try {
        await api.delete(`/admin/role/delete/${roleToDelete._id}`)
        setDeleteDialogOpen(false)
        setRoleToDelete(null)
        toast.success('Role deleted successfully.')
        refetch && refetch()
      } catch (error: any) {
        setDeleteDialogOpen(false)
        setRoleToDelete(null)
        toast.error(`Failed to delete: ${error?.response?.data?.message || error?.message || 'Unknown error'}`)
      }
    } else {
      setDeleteDialogOpen(false)
      setRoleToDelete(null)
    }
  }

  const cancelDelete = () => {
    setDeleteDialogOpen(false)
    setRoleToDelete(null)
  }

  // Update/activate/inactivate roles
  const handleUpdate = (role: any) => {
    // TODO: Implement update logic
    handleMenuClose()
    // alert('Update ' + role.name)
  }

  /**
   * Uses PATCH to /admin/role/update/{roleId}/active to activate,
   * PATCH to /admin/role/update/{roleId}/inactive to deactivate
   * Dynamically substitute id.
   */
  const handleToggleActive = async (role: any) => {
    handleMenuClose()
    if (!role?._id) return

    try {
      const apiUrl = `/admin/role/update/${role._id}/${role.isActive ? 'inactive' : 'active'}`
      await api.patch(apiUrl)
      toast.success(`Role ${role.isActive ? 'deactivated' : 'activated'} successfully.`)
      refetch && refetch()
    } catch (error: any) {
      toast.error(
        `Failed to ${role.isActive ? 'deactivate' : 'activate'}: ${error?.response?.data?.message || error?.message || 'Unknown error'}`
      )
    }
  }

  // Vars
  const typographyProps: TypographyProps = {
    children: 'Edit Role',
    component: Link,
    color: 'primary',
    onClick: e => e.preventDefault()
  }

  const CardProps: CardProps = {
    className: 'cursor-pointer bs-full',
    children: (
      <Grid container className='bs-full'>
        <Grid size={{ xs: 5 }}>
          <div className='flex items-end justify-center bs-full'>
            <img alt='add-role' src='/images/illustrations/characters/9.png' height={130} />
          </div>
        </Grid>
        <Grid size={{ xs: 7 }}>
          <CardContent>
            <div className='flex flex-col items-end gap-4 text-right'>
              <Button variant='contained' size='small'>
                Add Role
              </Button>
              <Typography>
                Add new role, <br />
                if it doesn&#39;t exist.
              </Typography>
            </div>
          </CardContent>
        </Grid>
      </Grid>
    )
  }

  return (
    <>
      <style>
        {`
          .equal-height-role-card {
            height: 100%;
            display: flex;
            flex-direction: column;
          }
          .equal-height-role-card > .MuiCardContent-root {
            flex: 1 1 auto;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
          }
        `}
      </style>
      <Grid container spacing={6}>
        {paginatedRoles.map((item, index) => (
          <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={item._id}>
            <Card className="equal-height-role-card">
              <CardContent className='flex flex-col gap-4'>
                <div className='flex items-center justify-between'>
                  <Typography className='grow'>{`Total ${item.permissions ?? 0} permissions`}</Typography>
                  <AvatarGroup total={item.permissions ?? 0}>
                    {getAvatarSrcs(item.permissions ?? 0).map((img, imgIdx) => (
                      <CustomAvatar key={imgIdx} alt={item.name} src={`/images/avatars/${img}`} size={40} />
                    ))}
                  </AvatarGroup>
                </div>
                <div className='flex justify-between items-center'>
                  <div className='flex flex-col items-start gap-1'>
                    <Typography variant='h5'>{item.name}</Typography>
                    <OpenDialogOnElementClick
                      element={Typography}
                      elementProps={typographyProps}
                      dialog={RoleDialog}
                      dialogProps={{ title: item.name }}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <IconButton>
                      <i className='ri-file-copy-line text-secondary' />
                    </IconButton>
                    <IconButton
                      aria-label="actions"
                      onClick={event => handleMenuOpen(event, item._id)}
                    >
                      <i className="ri-more-2-fill" />
                    </IconButton>
                    <Menu
                      anchorEl={menuAnchorEl}
                      open={activeMenuRoleId === item._id}
                      onClose={handleMenuClose}
                      anchorOrigin={{
                        vertical: 'bottom',
                        horizontal: 'right',
                      }}
                      transformOrigin={{
                        vertical: 'top',
                        horizontal: 'right',
                      }}
                    >
                      {/* <MenuItem onClick={() => handleUpdate(item)}>Update</MenuItem> */}
                      {/* <MenuItem onClick={() => handleToggleActive(item)}>
                        {item.isActive ? 'Deactivate' : 'Activate'}
                      </MenuItem> */}
                      <MenuItem onClick={() => handleDelete(item)} sx={{ color: 'error.main' }}>
                        Delete
                      </MenuItem>
                    </Menu>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Grid>
        ))}
        <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
          <OpenDialogOnElementClick element={Card} elementProps={CardProps} dialog={RoleDialog} />
        </Grid>
      </Grid>
      <div className='flex justify-center mt-6'>
        <Pagination
          count={pageCount}
          page={page}
          onChange={handlePageChange}
          variant="outlined"
          shape="rounded"
        />
      </div>

      {/* Delete confirmation dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={cancelDelete}
        aria-labelledby="delete-role-dialog-title"
        aria-describedby="delete-role-dialog-description"
      >
        <DialogTitle id="delete-role-dialog-title">
          Confirm Delete
        </DialogTitle>
        <DialogContent id="delete-role-dialog-description">
          <Typography>
            Are you sure you want to delete the role{' '}
            <span style={{ fontWeight: 'bold' }}>
              {roleToDelete?.name}
            </span>
            ?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={cancelDelete} variant="outlined" color="secondary">
            Cancel
          </Button>
          <Button onClick={confirmDelete} variant="contained" color="error">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default RoleCards
