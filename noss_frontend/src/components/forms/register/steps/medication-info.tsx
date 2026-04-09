import InputWrapper from '@/components/input/input-wrapper'
import { TextArea } from '@/components/input/textarea'
import type { RegisterSchema } from '@/schemas/register-schema'
import { useFormContext } from 'react-hook-form'

export default function MedicationInformationStep() {
  const { register, formState } = useFormContext<RegisterSchema>()
  const { errors } = formState


  return (
    <>
      <InputWrapper label={'Medicações ou Alergias'} error={errors.medicationOrAllergy}>
        <TextArea placeholder='ex.: Medicamentos: Usa Ritalina 20 mg 2x/dia; alérgico a amendoim.' {...register('medicationOrAllergy')} />
      </InputWrapper>
    </>
  )
}
