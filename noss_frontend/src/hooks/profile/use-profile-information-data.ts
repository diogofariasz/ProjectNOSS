import api from '@/lib/axios'
import { useQuery } from '@tanstack/react-query'
import type { AxiosPromise } from 'axios'
import z from 'zod'

export const informationSchema = z.object({
  name: z.string(),
  birth: z.string(),
  contact: z.string().min(1, 'O número de telefone é obrigatório.'),
  responsibleName: z.string(),
  responsibleContact: z.string(),
  medicationOrAllergy: z.string(),
})

export type InformationSchemaType = z.infer<typeof informationSchema>

const fetchData = (): AxiosPromise<InformationSchemaType> => {
  const response = api.get<InformationSchemaType>('/profile/info')
  return response
}

export function useProfileInformationData() {
  const query = useQuery({
    queryFn: fetchData,
    queryKey: ['information-data'],
  })

  return {
    ...query,
    data: query.data?.data,
  }
}
