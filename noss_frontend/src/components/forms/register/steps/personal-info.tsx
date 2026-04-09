import Input from '@/components/input/input'
import InputWrapper from '@/components/input/input-wrapper'
import { DateMaskInput } from '@/components/input/masks/date-mask-input'
import { PhoneMaskInput } from '@/components/input/masks/phone-mask-input'
import { type RegisterSchema } from '@/schemas/register-schema'
import { useFormContext } from 'react-hook-form'

export default function PersonalInformationStep() {
  const { register, formState } = useFormContext<RegisterSchema>()
  const { errors } = formState

  return (
    <>
      <InputWrapper label="Nome completo" error={errors.name}>
        <Input 
        size="full" 
        type="text" 
        placeholder='Seu nome completo'
        {...register('name')} /
        >
      </InputWrapper>

      <InputWrapper label="Data de Nascimento" error={errors.birth}>
        <DateMaskInput
          name="birth"
          placeholder="Sua data de nascimento"
          size="full"
          register={register}
        />
      </InputWrapper>

      <InputWrapper label="Número de telefone" error={errors.contact}>
        <PhoneMaskInput
          name="contact"
          placeholder="Seu número de telefone"
          size="full"
          register={register}
        />
      </InputWrapper>
    </>
  )
}
