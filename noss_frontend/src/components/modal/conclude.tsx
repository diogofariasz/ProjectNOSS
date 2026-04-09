import { Info } from 'lucide-react'
import Button from '../button'
import Modal from '../modal'
import LoadingSpinner from '../spinner'

interface ConcludeModal {
  isOpen: boolean
  isLoading: boolean
  message: string,
  onClose: () => void
  onConfirm: () => void
}

export function ActionConfirmationModal({
  isOpen,
  isLoading,
  message,
  onClose,
  onConfirm,
}: ConcludeModal) {
  if (!isOpen) return null

  return (
    <Modal>
      {/* Ícone */}
      <div className="mt-6 flex items-start">
        <div className="bg-neutral-400 border-neutral-200 w-14 h-14 rounded-full border-6 flex justify-center items-center">
          <Info
            className="w-8 h-8 text-neutral-900 font-bold"
            strokeWidth={2}
          />
        </div>
      </div>

      {/* Título */}
      <h2 className="text-xl font-semibold text-white mb-2">Concluir ação</h2>

      {/* Descrição */}
      <p className="text-sm text-neutral-400 leading-relaxed mb-8">
        {message}
      </p>

      {/* Botões */}
      <div className="flex gap-3">
        <Button
          size="full"
          corner="seconday"
          color="secondary"
          onClick={onClose}
          disabled={isLoading}
        >
          Cancelar
        </Button>

        <Button
          corner="seconday"
          size="full"
          onClick={onConfirm}
          disabled={isLoading}
        >
          {isLoading ? <LoadingSpinner /> : <p>Concluir</p>}
        </Button>
      </div>
    </Modal>
  )
}
