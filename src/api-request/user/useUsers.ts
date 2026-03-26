import { CreateUserDto, UpdateUserStatusDto, UsersDetailsResponse, UsersResponse } from "@/types/user";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createUser, fetchUsersDetails, fetchUsersList, updateUserStatusById } from "./userApi";
import { ListParamsType } from "@/types/common/commonResponse";

export function useUsersList(params?: ListParamsType) {
    return useQuery<UsersResponse, Error>({
      queryKey: ["users", params],
      queryFn: () => fetchUsersList(params),
      staleTime: 1000 * 60
    })
  }

  export function useUsersDetails(id: string) {
    return useQuery<UsersDetailsResponse, Error>({
      queryKey: ["users", id],
      queryFn: () => fetchUsersDetails(id),
      staleTime: 1000 * 60
    })
  }


  export function useCreateUser() {
    const qc = useQueryClient()

    return useMutation<any, Error, CreateUserDto>({
      mutationFn:(data: CreateUserDto) => createUser(data),
      onSuccess: () => {
        qc.invalidateQueries({ queryKey: ["users"] })
      }
    })
  }

  export function useUpdateUserStatus() {
    const qc = useQueryClient()

    return useMutation<any, Error, UpdateUserStatusDto>({
      mutationFn:(data: UpdateUserStatusDto) => updateUserStatusById(data.id, data.status),
      onSuccess: () => {
        qc.invalidateQueries({ queryKey: ["users"] })
      }
    })
  }
  