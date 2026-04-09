import api from '@/lib/axios'
import { useQuery } from '@tanstack/react-query'
import type { AxiosPromise } from 'axios'

type RequestsResponse = {
  data: RequestModel[]
  meta: {
		page: number,
		perPage: number,
		totalCount: number,
		totalPages: number
	}
}

const fetchData = (page: number): AxiosPromise<RequestsResponse> => {
  const response = api.get<RequestsResponse>(`/profile/requests?page=${page}&perPage=7`)
  return response
}

export function useProfileRequestsData(page: number) {
  const query = useQuery({
    queryKey: ['requests-profile-data', page],
    queryFn: ({ queryKey }) => {
      const [, pageParam] = queryKey as ['requests-profile-data', number]
      return fetchData(pageParam)
    },
  })

  return {
    ...query,
    data: query.data?.data,
  }
}
