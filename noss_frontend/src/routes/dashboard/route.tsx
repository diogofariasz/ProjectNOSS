import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import SideBar from '@/components/dashboard/sidebar'
import { useAuthStore } from '@/store/authStore'

export const Route = createFileRoute('/dashboard')({
  component: RouteComponent,
  beforeLoad: () => {
    const token = useAuthStore.getState().accessToken
    if (!token) throw redirect({ to: '/auth/login' })
  },
})

function RouteComponent() {
  return (
    <div className="flex text-neutral-50 font-lato">
      <SideBar />

      <main className='flex-1 overflow-auto max-h-dvh bg-neutral-1100'>
        <Outlet />
      </main>
    </div>
  )
}
