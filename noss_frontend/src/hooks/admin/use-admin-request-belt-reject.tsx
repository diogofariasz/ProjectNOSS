import api from '@/lib/axios'
import { useMutation } from '@tanstack/react-query'

type RequestReject = {
  id: number
  message: string
}

const handlePost = async ({ id, message }: RequestReject) => {
  return await api.post(`/admin/requests/${id}/reject`, { message })
}

export function useAdminRejectRequest() {
  const mutation = useMutation({
    mutationFn: handlePost,
  })

  return mutation
}
