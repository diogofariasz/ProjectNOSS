import Button from '@/components/button'
import { useAuth } from '@/hooks/auth/use-auth'
import { useAuthStore } from '@/store/authStore'
import { createFileRoute, Link, redirect } from '@tanstack/react-router'
import { useForm } from 'react-hook-form'

import { zodResolver } from '@hookform/resolvers/zod'

import logo from '@/assets/images/logo.svg'
import Input from '@/components/input/input'
import InputWrapper from '@/components/input/input-wrapper'
import PasswordInput from '@/components/input/password-input'
import LoadingSpinner from '@/components/spinner'
import { loginSchema, type LoginSchema } from '@/schemas/login-schema'
import { useEffect } from 'react'

export const Route = createFileRoute('/auth/login')({
  component: RouteComponent,
  beforeLoad: () => {
    const token = useAuthStore.getState().accessToken

    if (token) {
      throw redirect({ to: '/dashboard/home' })
    }
  },
})

function RouteComponent() {
  const { login, isLoading, error } = useAuth()
  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  })

  useEffect(() => {
    console.log('')
  }, [])

  return (
    <div
      className="home-container relative min-h-dvh bg-cover bg-center flex justify-center items-center px-4"
    >
      <form
        onSubmit={handleSubmit(login)}
        className="flex flex-col gap-6 w-full max-w-[616px] bg-neutral-950 my-10 px-6 sm:px-12 md:px-20 py-10 sm:py-16 md:py-20 rounded-[15px]"
      >
        <div className="self-center flex flex-col items-center">
          <img src={logo} alt="Logo" className="w-24" />

          <h1 className="text-neutral-50 text-header-g">Entrar</h1>
          <p className="text-neutral-400 text-title-m">
            Olá, bem-vindo de volta!
          </p>
        </div>

        {error && (
          <div className="text-red-800 w-full p-4 bg-red-400 border-red-800 border-2 rounded-[5px]">
            <p>{error}</p>
          </div>
        )}

        <div className="flex flex-col gap-6">
          <InputWrapper label={'Email'} error={errors.email}>
            <Input
              size="full"
              placeholder={'Digite seu e-mail aqui'}
              {...register('email')}
            />
          </InputWrapper>

          <InputWrapper label={'Senha'} error={errors.password}>
            <PasswordInput
              size="full"
              placeholder={'Digite sua senha aqui'}
              {...register('password')}
            />
          </InputWrapper>
        </div>

        <div>
          <Link
            to="/auth/recover"
            className="text-body-p text-neutral-300 underline"
          >
            Esqueci minha senha
          </Link>
        </div>

        <Button size="full" type="submit" disabled={isLoading || isSubmitting}>
          {isLoading ? <LoadingSpinner /> : 'Entrar'}
        </Button>

        <div className="text-body-g text-white flex gap-1 self-center">
          <p className="font-light">Não possui conta?</p>
          <Link to="/auth/register">Criar agora!</Link>
        </div>
      </form>
    </div>
  )
}
