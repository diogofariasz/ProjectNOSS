import api from '@/lib/axios'
import { useQuery } from '@tanstack/react-query'
import type { AxiosPromise } from 'axios'
import z from 'zod'

export const informationSchema = z.object({
  name: z.string(),
  birth: z.string(),
  contact: z.string().min(1, 'O número de telefone é obrigatório.'),
  responsibleName: z.string(),
  role: z.string(),
  responsibleContact: z.string(),
  medicationOrAllergy: z.string(),
})

export type InformationSchemaType = z.infer<typeof informationSchema>

const fetchData = (userId: string): AxiosPromise<InformationSchemaType> => {
  const response = api.get<InformationSchemaType>(`/admin/info/${userId}`)
  return response
}

export function useAdminInformationData(userId: string) {
  const query = useQuery({
    queryFn: () => fetchData(userId),
    queryKey: ['admin-information-data', userId],
  })

  return {
    ...query,
    data: query.data?.data,
  }
}
