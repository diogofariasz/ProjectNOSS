import Belt from '@/components/belt'
import Button from '@/components/button'
import { DateMaskInput } from '@/components/input/masks/date-mask-input'
import Modal from '@/components/modal'
import { useProfileRequestBeltCreate } from '@/hooks/profile/use-profile-request-belt-create'
import {
  createBeltSchema,
  type CreateBeltSchemaType,
} from '@/schemas/create-belt-schema'
import { convertDatesDeep } from '@/schemas/date-schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from '@tanstack/react-router'
import { X } from 'lucide-react'
import { useFieldArray, useForm } from 'react-hook-form'
import InputWrapper from '../input/input-wrapper'
import Selector, { Option } from '../input/selector'
import LoadingSpinner from '../spinner'

interface CreateBeltModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function CreateBeltModal({
  isOpen,
  onClose,
}: CreateBeltModalProps) {
  const { register, formState, handleSubmit, control, reset } =
    useForm<CreateBeltSchemaType>({
      resolver: zodResolver(createBeltSchema),
    })

  const resetAllInputs = () => {
    reset({
      color: '',
      date: '',
      degrees: [],
    })
  }

  const { errors } = formState

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'degrees',
  })

  const { mutate, error, isError, isPending } = useProfileRequestBeltCreate()

  const navigate = useNavigate()

  if (!isOpen) {
    return null
  }

  async function handleAddBeltRequest(createBelt: CreateBeltSchemaType) {
    const parsed = convertDatesDeep(createBelt)

    mutate(parsed, {
      onSuccess: () => {
        onClose()
        navigate({
          to: '/dashboard/requests',
          search: () => ({ tab: 0, page: 1 }),
        })
      },
    })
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
        <InputWrapper label="Faixa" error={errors.color}>
          <Selector placeholder="Escolha uma faixa" {...register('color')}>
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
            size="full"
            color="secondary"
            disabled={isPending}
            type="button"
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
            disabled={isPending}
          >
            {isPending ? <LoadingSpinner /> : <p>Concluir</p>}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
