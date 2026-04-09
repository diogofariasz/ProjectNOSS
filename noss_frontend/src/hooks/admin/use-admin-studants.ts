import api from '@/lib/axios'
import { useQuery } from '@tanstack/react-query'
import type { AxiosPromise } from 'axios'

export type Student = {
  id: number
  email: string
  name: string
  birth: string
  creationDate: string
}

type StudentsResponse = {
  data: Student[]
  meta: {
    page: number
    perPage: number
    totalCount: number
    totalPages: number
  }
}

const fetchData = (page: number): AxiosPromise<StudentsResponse> => {
  const response = api.get<StudentsResponse>(
    `/admin/students?page=${page}&perPage=8`,
  )
  return response
}

export function useAdminStudentsData(page: number) {
  const query = useQuery({
    queryFn: ({ queryKey }) => {
      const [, pageParam] = queryKey as ['students-admin-data', number]

      return fetchData(pageParam)
    },
    queryKey: ['students-admin-data', page],
  })

  return {
    ...query,
    data: query.data?.data,
  }
}
