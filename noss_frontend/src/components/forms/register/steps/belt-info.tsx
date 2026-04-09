import Belt from '@/components/belt'
import Button from '@/components/button'
import InputWrapper from '@/components/input/input-wrapper'
import { DateMaskInput } from '@/components/input/masks/date-mask-input'
import Selector, { Option } from '@/components/input/selector'
import type { RegisterSchema } from '@/schemas/register-schema'
import { X } from 'lucide-react'
import { useFieldArray, useFormContext } from 'react-hook-form'

export default function BeltInformationStep() {
  const { register, formState, control, watch } = useFormContext<RegisterSchema>()
  const { errors } = formState
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'lastBeltDegrees',
  })

  const lastBeltValue = watch('lastBelt')

  return (
    <>
      <InputWrapper label="Faixa atual" error={errors.lastBelt}>
        <Selector placeholder="Escolha uma faixa" {...register('lastBelt')}>
          <Option value="WHITE">
            <Belt color="WHITE" />
          </Option>

          <Option value="GRAY">
            <Belt color="GRAY" />
          </Option>

          <Option value="YELLOW">
            <Belt color="YELLOW" />
          </Option>

          <Option value="ORANGE">
            <Belt color="ORANGE" />
          </Option>

          <Option value="GREEN">
            <Belt color="GREEN" />
          </Option>

          <Option value="BLUE">
            <Belt color="BLUE" />
          </Option>

          <Option value="PURPLE">
            <Belt color="PURPLE" />
          </Option>

          <Option value="BROWN">
            <Belt color="BROWN" />
          </Option>

          <Option value="BLACK">
            <Belt color="BLACK" />
          </Option>
        </Selector>
      </InputWrapper>

      <InputWrapper label={'Data da Conquista'} error={errors.lastBeltDate}>
        <DateMaskInput size="full" name="lastBeltDate" register={register} />
      </InputWrapper>

      {
        (lastBeltValue !== undefined && lastBeltValue !== 'WHITE') && <InputWrapper label={'Começou a treinar em'} error={errors.firstBeltDate}>
        <DateMaskInput size="full" name="firstBeltDate" register={register} />
      </InputWrapper>
      }

      {fields.map((field, index) => {
        const error = errors?.lastBeltDegrees?.[index]?.date

        return (
          <div key={field.id} className="flex flex-col">
            <div className="w-full flex items-end gap-2">
              <div className="flex-1">
                <label>
                  <span className="text-neutral-50 font-lato text-body-g block font-normal">{`${index + 1}ª Divisa`}</span>

                  <DateMaskInput
                    size="full"
                    placeholder="Data de aquisição"
                    name={`lastBeltDegrees.${index}.date`}
                    hasErrors={!!error}
                    register={register}
                  />
                </label>
              </div>

              <Button color='secondary' className="h-14" onClick={() => remove(index)}>
                <X />
              </Button>
            </div>

            {error && <p className="text-red-400">{error.message}</p>}
          </div>
        )
      })}

      {fields.length < 4 && (
        <Button color='secondary' corner='seconday' type="button" onClick={() => append({ date: '' })}>
          Adicionar divisa
        </Button>
      )}
    </>
  )
}
