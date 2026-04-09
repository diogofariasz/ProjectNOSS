import api from '@/lib/axios'
import type { BeltModel } from '@/models/belt-model'
import { useQuery } from '@tanstack/react-query'
import type { AxiosPromise } from 'axios'

type BeltsResponse = BeltModel[]

const fetchData = (): AxiosPromise<BeltsResponse> => {
  const response = api.get<BeltsResponse>('/profile/belts')
  return response
}

export function useProfileBeltsData() {
  const query = useQuery({
    queryFn: fetchData,
    queryKey: ['belts-data'],
  })

  return {
    ...query,
    data: query.data?.data,
  }
}
