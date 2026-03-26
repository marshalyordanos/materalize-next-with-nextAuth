import { api } from '@/api-request'
import { ListParamsType } from '@/types/common/commonResponse';
import { GetRolesResponse } from '@/types/role';
import { useQuery } from "@tanstack/react-query";

export const getRoles = async (params?: ListParamsType): Promise<GetRolesResponse> => {
  const searchParams: string[] = [];
 
  if (params?.roleId) {
    searchParams.push(`roleType=${params.roleId}`);
  }
  if(params?.page) {
    searchParams.push(`page=${params.page}`);
  }
  if(params?.perPage) {
    searchParams.push(`perPage=${params.perPage}`);
  }
  const queryString = searchParams.length ? `?${searchParams.join("&")}` : "";

  const response = await api.get(`/admin/role/list${queryString}`);
  return response.data;
};

export const useRoles = (params?: ListParamsType) => {
  return useQuery<GetRolesResponse, Error>({
    queryKey: ["roles", params],
    queryFn: () => getRoles(params),
    staleTime: 1000 * 2, // 1 min cache
  });
};
