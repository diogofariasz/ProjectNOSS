import { useAuthStore } from '@/store/authStore'
import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/users')({
  beforeLoad: () => {
    const isAdmin = useAuthStore.getState().role == 'MASTER'
    if (!isAdmin) throw redirect({ to: '/dashboard/home' })
  },
})
