import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export type SharedUserProfileData = {
  date?: string
  format?: string
  timestamp?: number
}

interface UserState {
  sharedProfile: SharedUserProfileData | null
}

const initialState: UserState = {
  sharedProfile: null,
}

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setSharedProfile: (state, action: PayloadAction<SharedUserProfileData | null>) => {
      console.log("SET SHARED PROFILE", action.payload)
      state.sharedProfile = action.payload
    },
    clearSharedProfile: state => {
      state.sharedProfile = null
    },
  },
})

export const { setSharedProfile, clearSharedProfile } = userSlice.actions

export default userSlice.reducer

