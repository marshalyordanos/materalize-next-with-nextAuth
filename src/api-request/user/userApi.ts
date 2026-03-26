import { api } from '@/api-request'
import { ListParamsType } from '@/types/common/commonResponse'

import type { UsersResponse, CreateUserDto, UsersDetailsResponse } from '@/types/user'

function buildUsersQuery(params?: ListParamsType): string {
  const searchParams: string[] = []

  if (params?.roleId) {
    searchParams.push(`roleType=${params.roleId}`)
  }
  if (params?.countryId) {
    searchParams.push(`countryId=${params.countryId}`)
  }
  if (params?.status) {
    searchParams.push(`status=${params.status}`)
  }
  if (params?.search) {
    searchParams.push(`search=${params.search}`)
  }
  if (params?.page) {
    searchParams.push(`page=${params.page}`)
  }
  if (params?.perPage) {
    searchParams.push(`perPage=${params.perPage}`)
  }

  return searchParams.length ? `?${searchParams.join('&')}` : ''
}

export async function fetchUsersList(params?: ListParamsType): Promise<UsersResponse> {
  const qs = buildUsersQuery(params)
  const { data } = await api.get<UsersResponse>(`/admin/user/list${qs}`)

  
return data
}

export async function fetchUsersDetails(id: string): Promise<UsersDetailsResponse> {
  const { data } = await api.get<UsersDetailsResponse>(`/admin/user/get/${id}`)

  return data
}

export async function updateUserStatusById(id: string, status: "active" | "inactive"): Promise<any> {
  const { data } = await api.patch<any>(`/admin/user/update/${id}/status`, { status },{
    headers: {
      'Content-Type': 'application/json'
    }
  })

  return data
}


export async function createUser(jsonData: CreateUserDto): Promise<any> {
  const { data } = await api.post<any>('/admin/user/create', jsonData,{
    headers: {
      'Content-Type': 'application/json'
    }
  })

  
return data
}

