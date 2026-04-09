import type { BeltColor } from '@/components/belt'
import api from '@/lib/axios'
import { useQuery } from '@tanstack/react-query'
import type { AxiosPromise } from 'axios'

type AcademyPosition = {
  position: number
  id: number
  name: string
  color: BeltColor
  belt_date: string
  last_degree_date?: string
  degree_count: number
}

type AcademyResponse = {
  data: AcademyPosition[]
  meta: {
    page: number
    totalPages: number
  }
}

const fetchData = (page: number): AxiosPromise<AcademyResponse> => {
  const response = api.get<AcademyResponse>(`/profile/academy?page=${page}&perPage=8`)
  return response
}

export function useProfileAcademyData(page: number) {
  const query = useQuery({
    queryKey: ['academy-profile-data', page],
    queryFn: ({ queryKey }) => {
      const [, pageParam] = queryKey as ['academy-profile-data', number]
      return fetchData(pageParam)
    },
  })

  return {
    ...query,
    data: query.data?.data,
  }
}
