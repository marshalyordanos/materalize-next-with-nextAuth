import { api } from '@/api-request'
import { ListParamsType } from '@/types/common/commonResponse'
import { CountriesResponse } from '@/types/countries'

import type { UsersResponse, CreateUserDto } from '@/types/user'

function buildUsersQuery(params?: ListParamsType): string {
  const searchParams: string[] = []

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

export async function fetchCountriesList(params?: ListParamsType): Promise<CountriesResponse> {
  const qs = buildUsersQuery(params)
  const { data } = await api.get<CountriesResponse>(`/public/country/list${qs}`)

  
return data
}


