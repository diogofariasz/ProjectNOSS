import { useAdminApproveRequest } from '@/hooks/admin/use-admin-request-belt-approve'
import { useQueryClient } from '@tanstack/react-query'
import { Check } from 'lucide-react'
import Button from '../button'
import Modal from '../modal'
import LoadingSpinner from '../spinner'

interface ApproveModal {
  request?: RequestModel
  onClose: () => void
}

export function ApproveRequestModal({ request, onClose }: ApproveModal) {
  
  const { mutate, isPending, isError, error } = useAdminApproveRequest()
  
  const queryClient = useQueryClient()
  
  if (!request) return null
  
  const handleApproveRequest = () => {
    mutate(
      { id: request.id },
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
        <div className="bg-[#8BCC9A] border-[#D3FECC] w-14 h-14 rounded-full border-6 flex justify-center items-center">
          <Check className="w-8 h-8 text-[#083A00] font-bold" strokeWidth={3} />
        </div>
      </div>

      <h2 className="text-xl font-semibold text-neutral-50 mb-2">
        Aprovar solicitação
      </h2>

      <p className="text-sm text-neutral-400 mb-8 leading-relaxed">
        Antes de confirmar, certifique-se de que todos os dados estão corretos.
      </p>

      <div className="flex gap-3">
        <Button
          onClick={onClose}
          disabled={isPending}
          color="secondary"
          size="full"
          corner="seconday"
        >
          Cancelar
        </Button>
        <Button
          onClick={handleApproveRequest}
          disabled={isPending}
          size="full"
          corner="seconday"
        >
          {isPending ? <LoadingSpinner /> : <p>Confirmar</p>}
        </Button>
      </div>
    </Modal>
  )
}
