import Belt from '@/components/belt'
import Button from '@/components/button'
import { DateMaskInput } from '@/components/input/masks/date-mask-input'
import Modal from '@/components/modal'
import { useProfileRequestBeltEdit } from '@/hooks/profile/use-profile-request-belt-edit'
import type { BeltModel } from '@/models/belt-model'
import { convertDatesDeep, formatDateString } from '@/schemas/date-schema'
import {
  editBeltSchema,
  type EditBeltSchemaType,
} from '@/schemas/edit-belt-schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { X } from 'lucide-react'
import { useEffect } from 'react'
import { useFieldArray, useForm } from 'react-hook-form'
import InputWrapper from '../input/input-wrapper'
import LoadingSpinner from '../spinner'

import { useNavigate } from '@tanstack/react-router'

interface EditBeltModalProps {
  belt?: BeltModel
  onClose: () => void
}

export default function EditBeltModal({ belt, onClose }: EditBeltModalProps) {
  const { register, formState, handleSubmit, control, reset } =
    useForm<EditBeltSchemaType>({
      resolver: zodResolver(editBeltSchema),
    })

  const resetAllInputs = () => {
    reset({
      date: '',
      degrees: [],
    })
  }

  useEffect(() => {
    if (!belt) return

    reset({
      id: belt.id,
      date: formatDateString(belt.date) ?? '',
      degrees: belt.degrees.map((degree) => ({
        id: degree.id,
        date: formatDateString(degree.date),
      })),
    })
  }, [belt, reset])

  const { mutate, error, isError, isPending } = useProfileRequestBeltEdit()

  const { errors, isDirty } = formState

  const navigate = useNavigate()

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'degrees',
  })

  if (!belt) {
    return null
  }

  const handleAddBeltRequest = (editBelt: EditBeltSchemaType) => {
    const parsed = convertDatesDeep(editBelt)

    let same = parsed.date.toISOString() == belt.date

    if (belt.degrees.length != parsed.degrees.length) {
      same = false
    } else {
      for (let i = 0; i < belt.degrees.length; i++) {
        const degreeBefore = belt.degrees[i]
        const degreeAfter = parsed.degrees[i]

        if (degreeBefore.date != degreeAfter.date.toISOString()) {
          same = false
          break
        }
      }
    }

    if (!same) {
      mutate(parsed, {
        onSuccess: async () => {
          onClose()
          navigate({
            to: '/dashboard/requests',
            search: () => ({ tab: 0, page: 1 }),
          })
        },
      })
    }
  }

  return (
    <Modal className="w-full max-w-full">
      {isError && (
        <div className="text-red-800 w-full p-4 bg-red-400 border-red-800 border-2 rounded-[5px] mb-4">
          <p> {(error as any)?.response?.data?.message}</p>
        </div>
      )}

      <form
        onSubmit={handleSubmit(handleAddBeltRequest)}
        className="flex flex-col gap-4"
      >
        <Belt color={belt.color} />

        <InputWrapper label={'Data da Conquista'} error={errors.date}>
          <DateMaskInput size="full" name="date" register={register} />
        </InputWrapper>

        {fields.map((field, index) => {
          const error = errors?.degrees?.[index]?.date

          return (
            <div key={field.id} className="flex flex-col">
              <div className="w-full flex items-end gap-2">
                <div className="flex-1">
                  <label>
                    <span className="text-neutral-50 font-lato text-body-g block font-normal">{`${index + 1}ª Divisa`}</span>

                    <DateMaskInput
                      size="full"
                      placeholder="Data de aquisição"
                      name={`degrees.${index}.date`}
                      hasErrors={!!error}
                      register={register}
                    />
                  </label>
                </div>

                <Button
                  color="secondary"
                  className="h-14"
                  disabled={isPending}
                  onClick={() => remove(index)}
                >
                  <X />
                </Button>
              </div>

              {error && <p className="text-red-400">{error.message}</p>}
            </div>
          )
        })}

        {fields.length < 4 && (
          <Button
            color="secondary"
            corner="seconday"
            type="button"
            disabled={isPending}
            onClick={() => append({ date: '' })}
          >
            Adicionar divisa
          </Button>
        )}

        <div className="flex gap-4">
          <Button
            type="button"
            size="full"
            color="secondary"
            disabled={isPending}
            onClick={() => {
              resetAllInputs()
              onClose()
            }}
          >
            <p>Cancelar</p>
          </Button>

          <Button
            type="submit"
            size="full"
            color="primary"
            disabled={isPending || !isDirty}
          >
            {isPending ? <LoadingSpinner /> : <p>Concluir</p>}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
