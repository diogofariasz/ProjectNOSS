import api from '@/lib/axios'
import { useMutation } from '@tanstack/react-query'

type RequestApprove = {
  id: number
}

const handlePost = async ({ id }: RequestApprove) => {
  return await api.post(`/admin/requests/${id}/approve`)
}

export function useAdminApproveRequest() {
  const mutation = useMutation({
    mutationFn: handlePost,
  })

  return mutation
}
