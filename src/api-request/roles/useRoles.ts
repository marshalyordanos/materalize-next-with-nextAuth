import { api } from '@/api-request'
import { GetRolesResponse } from '@/types/role';
import { useQuery } from "@tanstack/react-query";

export const getRoles = async (roleType?: string): Promise<GetRolesResponse> => {
  const searchParams: string[] = [];
 
  if (roleType) {
    searchParams.push(`roleType=${roleType}`);
  }
  const queryString = searchParams.length ? `?${searchParams.join("&")}` : "";

  const response = await api.get(`/admin/role/list${queryString}`);
  return response.data;
};

export const useRoles = (roleType?: string) => {
  return useQuery<GetRolesResponse, Error>({
    queryKey: ["roles", roleType],
    queryFn: () => getRoles(roleType),
    staleTime: 1000 * 2, // 1 min cache
  });
};
