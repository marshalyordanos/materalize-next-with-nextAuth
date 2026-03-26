import {  useQuery,  } from "@tanstack/react-query";
import { fetchCountriesList } from "./countriesApi";
import { CountriesResponse } from "@/types/countries";
import { ListParamsType } from "@/types/common/commonResponse";


export function useCountriesList(params?: ListParamsType) {
    return useQuery<CountriesResponse, Error>({
      queryKey: ["countries", params],
      queryFn: () => fetchCountriesList(params),
      staleTime: 1000 * 60
    })
  }


  