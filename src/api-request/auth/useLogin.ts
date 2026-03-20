/* eslint-disable unused-imports/no-unused-vars */
'use client'

import { useMutation } from '@tanstack/react-query'
import { useDispatch } from 'react-redux'

import { api } from '@/api-request'
import { setCredentials } from '@/redux-store/slices/auth'

export const loginApi = async (payload: { email: string; password: string }) => {
  const res = await api.post('/public/auth/login/credential', payload)
  return res.data.data
}

export const useLogin = () => {
  const dispatch = useDispatch()

  return useMutation({
    mutationFn: loginApi,

    onSuccess: (data) => {
      localStorage.setItem('accessToken', data.accessToken)
      localStorage.setItem('refreshToken', data.refreshToken)

      dispatch(
        setCredentials({
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
          role: data.roleType,
        })
      )
    },
  })
}
