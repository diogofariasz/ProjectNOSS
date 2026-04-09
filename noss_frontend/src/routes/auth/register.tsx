import { createFileRoute } from '@tanstack/react-router'
import '../../styles.css'
import RegisterForm from '@/components/forms/register/register-form'


export const Route = createFileRoute('/auth/register')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div
      className="home-container relative min-h-dvh bg-cover bg-center flex justify-center items-center px-4"
    >
      <RegisterForm />
    </div>
  )
}
