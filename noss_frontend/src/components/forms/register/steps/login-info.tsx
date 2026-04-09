import Input from '@/components/input/input'
import InputWrapper from '@/components/input/input-wrapper'
import PasswordInput from '@/components/input/password-input'
import { type RegisterSchema } from '@/schemas/register-schema'
import { useFormContext } from 'react-hook-form'

export default function LoginInformationStep() {
  const { register, formState } = useFormContext<RegisterSchema>()
  const { errors } = formState

  return (
    <>
      <InputWrapper label="E-mail" error={errors.email}>
        <Input 
        size="full" 
        type="email" 
        placeholder='Seu e-mail'
        {...register('email')} 
        />
      </InputWrapper>

      <InputWrapper label="Senha" error={errors.password?.value}>
        <PasswordInput
          size="full"
          type="password"
          placeholder='Sua senha'
          {...register('password.value')}
        />
      </InputWrapper>

      <InputWrapper
        label="Confirmar senha"
        error={errors.password?.confirmValue}
      >
        <PasswordInput
          size="full"
          type="password"
          placeholder='Confirmar sua senha'
          {...register('password.confirmValue')}
        />
      </InputWrapper>
    </>
  )
}
