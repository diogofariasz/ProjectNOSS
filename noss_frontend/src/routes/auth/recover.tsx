import { createFileRoute } from '@tanstack/react-router'
import '../../styles.css'
import RecoverForm from '@/components/forms/recover/recover-form'


export const Route = createFileRoute('/auth/recover')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div
      className="home-container relative min-h-dvh bg-cover bg-center flex justify-center items-center px-4"
    >
      <RecoverForm />
    </div>
  )
}
