import Input from '@/components/input/input'
import InputWrapper from '@/components/input/input-wrapper'
import { PhoneMaskInput } from '@/components/input/masks/phone-mask-input'
import { type RegisterSchema } from '@/schemas/register-schema'
import { useFormContext } from 'react-hook-form'

export default function ParentalInformationStep() {
  const { register, formState } = useFormContext<RegisterSchema>()
  const { errors } = formState

  return (
    <>
      <InputWrapper label="Nome do responsável" error={errors.responsibleName}>
        <Input
          placeholder="Nome completo"
          size="full"
          type="text"
          {...register('responsibleName')}
        />
      </InputWrapper>

      <InputWrapper
        label="Número do responsável"
        error={errors.responsibleContact}
      >
        <PhoneMaskInput
          name="responsibleContact"
          placeholder="Número de telefone"
          size="full"
          register={register}
        />
      </InputWrapper>
    </>
  )
}
