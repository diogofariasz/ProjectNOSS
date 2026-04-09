import { createBeltPayloadSchema } from '@/schemas/create-belt-payload-schema'
import { formatDate } from '@/schemas/date-schema'
import { editBeltPayloadSchema } from '@/schemas/edit-belt-payload-schema'
import Belt from '../belt'
import Button from '../button'
import Modal from '../modal'

interface ViewRequestModalProps {
  request?: RequestModel
  onClose?: () => void
}

export default function ViewRequestModal({
  request,
  onClose,
}: ViewRequestModalProps) {
  if (!request) {
    return null
  }

  switch (request.type) {
    case 'EDIT_BELT': {
      return <ViewBeltEditRequest request={request} onClose={onClose} />
    }

    case 'CREATE_BELT': {
      return <ViewBeltCreationRequest request={request} onClose={onClose} />
    }

    default:
      return null
  }
}

interface ViewBeltRequestProps {
  request: RequestModel
  onClose?: () => void
}

function ViewBeltEditRequest({ request, onClose }: ViewBeltRequestProps) {
  const payload = editBeltPayloadSchema.parse(request.payload) // alguma forma mais segura de fazer isso?

  if (!payload) {
    return null
  }

  return (
    <Modal className="lg:min-w-fit min-w-full">
      {request.message && (
        <div className='mb-4'>
          <span className="text-lg text-neutral-50 font-medium">
            Mensagem de { request.reviewer ? request.reviewer.name : "Admin" }
          </span>

          <p className='text-neutral-200 max-w-[700px]'>{request.message}</p>
        </div>
      )}
      <div className="flex gap-6 flex-col lg:flex-row max-w-full">
        {/* ===== BEFORE ===== */}

        <div className="flex flex-col gap-4 p-5 rounded-xl bg-neutral-800 border border-neutral-700 lg:min-w-[360px]">
          <span className="text-lg text-neutral-50 font-medium">Antes</span>

          <span className="text-sm text-neutral-300">Faixa</span>

          <Belt color={payload.color}>
            Tornou-se em:
            <br />
            {formatDate(payload.before.date)}
          </Belt>

          <span className="text-sm text-neutral-300 mt-2">Divisas:</span>

          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            {payload.before.degrees && payload.before.degrees.length > 0 ? (
              payload.before.degrees.map((degree, index) => (
                <div
                  key={index}
                  className="
                    flex items-start gap-3
                    p-3 rounded-lg
                    border border-neutral-600
                    bg-neutral-900/40
                  "
                >
                  <div
                    className="
                      w-8 h-8
                      flex items-center justify-center
                      rounded-md
                      border border-neutral-700
                      text-sm text-neutral-50
                    "
                  >
                    {index + 1}ª
                  </div>

                  <div className="text-sm text-neutral-300">
                    <p>Adquirido em</p>
                    <p className="text-neutral-400">
                      {formatDate(degree.date)}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p>Nenhuma</p>
            )}
          </div>
        </div>

        {/* ===== AFTER ===== */}
        <div className="flex flex-col gap-4 p-5 rounded-xl bg-neutral-900 border border-neutral-700 lg:min-w-[360px]">
          <span className="text-lg text-neutral-50 font-medium">Depois</span>

          <span className="text-sm text-neutral-300">Faixa</span>

          <Belt color={payload.color}>
            Tornou-se em:
            <br />
            {formatDate(payload.after.date)}
          </Belt>

          <span className="text-sm text-neutral-300 mt-2">Divisas:</span>

          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            {payload.after.degrees && payload.after.degrees.length > 0 ? (
              payload.after.degrees.map((degree, index) => (
                <div
                  key={index}
                  className="
                    flex items-start gap-3
                    p-3 rounded-lg
                    border border-neutral-600
                    bg-neutral-900/40
                  "
                >
                  <div
                    className="
                      w-8 h-8
                      flex items-center justify-center
                      rounded-md
                      border border-neutral-700
                      text-sm text-neutral-50
                    "
                  >
                    {index + 1}ª
                  </div>

                  <div className="text-sm text-neutral-300">
                    <p>Adquirido em</p>
                    <p className="text-neutral-400">
                      {formatDate(degree.date)}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p>Nenhuma</p>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 mt-6">
        <Button color="primary" corner="seconday" onClick={onClose}>
          Concluir
        </Button>
      </div>
    </Modal>
  )
}

function ViewBeltCreationRequest({ request, onClose }: ViewBeltRequestProps) {
  const payload = createBeltPayloadSchema.parse(request.payload)

  if (!payload) {
    return null
  }

  return (
    <Modal>
      {request.message && (
        <div className='mb-2'>
          <span className="text-lg text-neutral-50 font-medium">
             Mensagem de { request.reviewer ? request.reviewer.name : "Admin" }
          </span>

          <p className='text-neutral-200'>{request.message}</p>
        </div>
      )}

      <div className="flex flex-col gap-2">
        <span className="text-lg font-medium text-neutral-50">Nova Faixa</span>

        <Belt color={payload.color}>
          Adquirido em:
          <br />
          {formatDate(payload.date)}
        </Belt>
      </div>

      <div className="flex flex-col gap-3 mb-4">
        <span className="text-lg font-medium text-neutral-50">
          Divisas adicionadas
        </span>

        <div className="grid grid-cols-2 gap-3">
          {payload.degrees && payload.degrees.length > 0 ? (
            payload.degrees.map((degree, index) => (
              <div
                key={index}
                className="
                flex items-start gap-3
                p-3 rounded-lg
                border border-neutral-800
                bg-neutral-900/40
              "
              >
                <div
                  className="
                  w-8 h-8
                  flex items-center justify-center
                  rounded-md
                  border border-neutral-700
                  text-sm text-neutral-50
                "
                >
                  {index + 1}ª
                </div>

                <div className="text-sm text-neutral-300">
                  <p>Adquirido em</p>
                  <p className="text-neutral-400">{formatDate(degree.date)}</p>
                </div>
              </div>
            ))
          ) : (
            <p>Nenhuma</p>
          )}
        </div>
      </div>

      <Button color="primary" corner="seconday" onClick={onClose}>
        Fechar
      </Button>
    </Modal>
  )
}
