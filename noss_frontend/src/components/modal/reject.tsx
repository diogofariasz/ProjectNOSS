import { useAdminRejectRequest } from '@/hooks/admin/use-admin-request-belt-reject'
import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { ShieldAlert } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import Button from '../button'
import InputWrapper from '../input/input-wrapper'
import { TextArea } from '../input/textarea'
import Modal from '../modal'
import LoadingSpinner from '../spinner'

const rejectRequestSchema = z.object({
  reason: z
    .string()
    .min(1, 'O motivo é obrigatório')
    .max(500, 'O motivo não pode ter mais que 500 caracteres'),
})

type RejectRequestFormData = z.infer<typeof rejectRequestSchema>

interface RejectModal {
  request?: RequestModel
  onClose: () => void
}

export function RejectRequestModal({ request, onClose }: RejectModal) {
  const { mutate, isPending, isError, error } = useAdminRejectRequest()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RejectRequestFormData>({
    resolver: zodResolver(rejectRequestSchema),
    defaultValues: {
      reason: '',
    },
  })

  const queryClient = useQueryClient()

  if (!request) return null

  const onSubmit = ({ reason }: RejectRequestFormData) => {
    mutate(
      { id: request.id, message: reason },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({
            queryKey: ['requests-admin-data'],
          })

          onClose()
        },
      },
    )
  }

  return (
    <Modal>
      {isError && (
        <div className="text-red-800 w-full p-4 bg-red-400 border-red-800 border-2 rounded-[5px]">
          <p> {(error as any)?.response?.data?.message}</p>
        </div>
      )}

      <div className="mt-6 flex items-start">
        <div className="bg-[#FFF87C] border-[#FFF9B7] w-14 h-14 rounded-full border-6 flex justify-center items-center">
          <ShieldAlert
            className="w-8 h-8 text-[#8F8729] font-bold"
            strokeWidth={2}
          />
        </div>
      </div>

      <h2 className="text-xl font-semibold text-neutral-50 mb-2">
        Negar solicitação
      </h2>

      <p className="text-sm text-neutral-400 mb-4">
        Antes de rejeitar, conte o motivo na caixa abaixo.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <InputWrapper error={errors.reason}>
          <TextArea
            placeholder="ex.: Quantidade de divisas errada..."
            {...register('reason')}
          />
        </InputWrapper>

        <div className="flex gap-3">
          <Button
            type="button"
            onClick={onClose}
            disabled={isPending}
            size="full"
            color="secondary"
            corner="seconday"
          >
            Cancelar
          </Button>

          <Button
            type="submit"
            disabled={isPending}
            size="full"
            corner="seconday"
          >
            {isPending ? <LoadingSpinner /> : 'Confirmar'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
