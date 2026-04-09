import api from '@/lib/axios'
import { useQuery } from '@tanstack/react-query'
import type { AxiosPromise } from 'axios'

type RequestsResponse = {
  data: RequestModel[]
  meta: {
    page: number
    perPage: number
    totalCount: number
    totalPages: number
  }
}

const fetchData = (page: number): AxiosPromise<RequestsResponse> => {
  const response = api.get<RequestsResponse>(`/admin/requests?page=${page}&perPage=7`)
  return response
}

export function useAdminRequestsData(page: number) {
  const query = useQuery({
    queryFn: ({ queryKey }) => {
      const [, pageParam] = queryKey as ['requests-admin-data', number]

      return fetchData(pageParam)
    },
    queryKey: ['requests-admin-data', page],
  })

  return {
    ...query,
    data: query.data?.data,
  }
}
