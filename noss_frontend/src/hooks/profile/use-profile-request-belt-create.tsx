import api from '@/lib/axios'
import type { CreateBeltSchemaType } from '@/schemas/create-belt-schema'
import { useMutation } from '@tanstack/react-query'

const handlePost = async (data: CreateBeltSchemaType) => {
  return await api.post('/profile/request/create', data)
}

export function useProfileRequestBeltCreate() {
  const mutation = useMutation({
    mutationFn: handlePost,
  })

  return mutation
}
