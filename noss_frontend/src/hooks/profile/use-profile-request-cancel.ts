import api from '@/lib/axios'
import { useMutation } from '@tanstack/react-query'

type RequestCancel = {
  id: number
}

const handleDelete = async ({ id }: RequestCancel) => {
  return await api.delete(`/profile/request/${id}/cancel`)
}


export function useProfileRequestCancel() {
  const mutation = useMutation({
    mutationFn: handleDelete,
  })

  return mutation
}
