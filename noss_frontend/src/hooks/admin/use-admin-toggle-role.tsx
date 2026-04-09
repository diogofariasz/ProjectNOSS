import api from '@/lib/axios'
import { useMutation } from '@tanstack/react-query'

type RequestReject = {
  id: string
}

const handlePatch = async ({ id }: RequestReject) => {
  return await api.patch(`/admin/role/${id}/toggle`)
}

export function useAdminToggleRole() {
  const mutation = useMutation({
    mutationFn: handlePatch,
  })

  return mutation
}
