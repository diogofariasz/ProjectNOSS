import api from '@/lib/axios'
import type { EditBeltSchemaType } from '@/schemas/edit-belt-schema'
import { useMutation } from '@tanstack/react-query'

const handlePost = async (data: EditBeltSchemaType) => {
  return await api.post('/profile/request/edit', data)
}

export function useProfileRequestBeltEdit() {
  const mutation = useMutation({
    mutationFn: handlePost,
  })

  return mutation
}
