import api from '@/lib/axios'
import type { BeltModel } from '@/models/belt-model'
import { useQuery } from '@tanstack/react-query'
import type { AxiosPromise } from 'axios'

type BeltsResponse = BeltModel[]

const fetchData = (userId: string): AxiosPromise<BeltsResponse> => {
  const response = api.get<BeltsResponse>(`/admin/belts/${userId}`)
  return response
}

export function useAdminBeltsData(userId: string) {
  const query = useQuery({
    queryFn: () => fetchData(userId),
    queryKey: ['admin-belts-data', userId],
  })

  return {
    ...query,
    data: query.data?.data,
  }
}
