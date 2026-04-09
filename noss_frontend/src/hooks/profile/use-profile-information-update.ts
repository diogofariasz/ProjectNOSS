import api from '@/lib/axios'
import { useMutation } from '@tanstack/react-query'
import type { InformationSchemaType } from './use-profile-information-data'

const handleUpdate = async (data: Partial<InformationSchemaType>) => {
  return await api.put("/profile/info", data)
}


export function useProfileInformationUpdate() {
  const mutation = useMutation({
    mutationFn: handleUpdate,
  })

  return mutation
}
