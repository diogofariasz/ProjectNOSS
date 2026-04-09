import Button from '@/components/button'
import Header from '@/components/dashboard/header'
import { ActionConfirmationModal } from '@/components/modal/conclude'
import ViewRequestModal from '@/components/modal/view-request'
import Pagination from '@/components/pagination'
import LoadingSpinner from '@/components/spinner'
import StatusBadge from '@/components/status-badge'
import { useProfileRequestCancel } from '@/hooks/profile/use-profile-request-cancel'
import { useProfileRequestsData } from '@/hooks/profile/use-profile-requests-data'
import { useQueryClient } from '@tanstack/react-query'

import { ApproveRequestModal } from '@/components/modal/approve'
import { RejectRequestModal } from '@/components/modal/reject'
import { useAdminRequestsData } from '@/hooks/admin/use-admin-requests-data'
import { useAuth } from '@/hooks/auth/use-auth'
import { formatDateString } from '@/schemas/date-schema'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { Ban, Check, Eye } from 'lucide-react'
import { useState } from 'react'
import z from 'zod'

const requestsSearchSchema = z.object({
  tab: z.coerce.number().default(0),
  page: z.coerce.number().default(1),
})

export const Route = createFileRoute('/dashboard/requests')({
  component: RouteComponent,
  validateSearch: (search) => requestsSearchSchema.parse(search),
})

const tabs = [
  {
    display: 'Minhas Solicitações',
    component: MyRequestsTab,
    requireAdmin: false,
  },
  {
    display: 'Solicitações Pendentes',
    component: AllRequestsTab,
    requireAdmin: true,
  },
] as const

type Tab = (typeof tabs)[number]

function RouteComponent() {
  const { tab: tabIndex, page } = Route.useSearch()
  const { isAdmin } = useAuth()

  const activeTab = tabs[tabIndex]

  if (!activeTab) {
    return null
  }

  const navigate = useNavigate({ from: Route.fullPath })

  function handleChangeTab(index: number) {
    navigate({ search: (prev) => ({ ...prev, tab: index, page: 1 }) })
  }

  function handleChangePage(page: number) {
    navigate({ search: (prev) => ({ ...prev, page: page }) })
  }

  function isAllowedTab(tab: Tab) {
    return !tab.requireAdmin || (tab.requireAdmin && isAdmin)
  }

  if (!isAllowedTab(activeTab)) {
    return null
  }

  const ActiveTabComponent = activeTab.component

  return (
    <div className="h-dvh flex flex-col">
      <Header
        title="Solicitações"
        subtitle="Confira as modificações de seus alunos"
      />

      <main className="p-6 flex-1 flex flex-col overflow-hidden">
        <div className="flex gap-8 border-b border-neutral-950 mb-8 bg-neutral-1100 pt-4">
          {tabs.map((tab, index) => {
            return (
              isAllowedTab(tab) && (
                <button
                key={index}
                  onClick={() => handleChangeTab(index)}
                  className={`pb-3 text-sm font-medium transition-colors relative top-px cursor-pointer ${
                    tabIndex === index
                      ? 'text-neutral-50 border-b-2 border-neutral-50'
                      : 'text-neutral-400 hover:text-neutral-200'
                  }`}
                >
                  {tab.display}
                </button>
              )
            )
          })}
        </div>

        <ActiveTabComponent searchPage={page} onChangePage={handleChangePage} />
      </main>
    </div>
  )
}

type TabProps = {
  searchPage: number
  onChangePage: (page: number) => void
}

function MyRequestsTab({ searchPage, onChangePage }: TabProps) {
  const { data } = useProfileRequestsData(searchPage)

  const [cancelId, setCancelId] = useState(-1)
  const [selectedRequest, setSelectedRequest] = useState<
    undefined | RequestModel
  >(undefined)

  function handleOpenView(request: RequestModel) {
    setSelectedRequest(request)
  }

  function handleCloseView() {
    setSelectedRequest(undefined)
  }

  function handleCloseRequestCancelation() {
    setCancelId(-1)
  }

  function handleOpenCancelConfirmation(id: number) {
    setCancelId(id)
  }

  const { mutate, isPending } = useProfileRequestCancel()
  const queryClient = useQueryClient()

  function handleConfirmRequestCancelation() {
    mutate(
      { id: cancelId },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({
            queryKey: ['requests-profile-data'],
          })

          handleCloseRequestCancelation()
        },
      },
    )
  }

  if (!data) {
    return (
      <div>
        <LoadingSpinner />
      </div>
    )
  }

  const requests: RequestModel[] = data.data
  const { page, totalPages } = data.meta

  return (
    <>
      <ActionConfirmationModal
        isOpen={cancelId !== -1}
        isLoading={isPending}
        message={`Tem certeza de que deseja cancelar o envio desta requisição? Para continuar, confirme ou cancele usando um dos botões abaixo.`}
        onClose={handleCloseRequestCancelation}
        onConfirm={handleConfirmRequestCancelation}
      />

      <ViewRequestModal onClose={handleCloseView} request={selectedRequest} />

      <div className="bg-neutral-1000 border border-neutral-950 rounded-xl overflow-x-hidden">
        {/* Cabeçalho */}
        <div className="hidden lg:grid grid-cols-5 p-4 min-w-[450px] border-b border-neutral-950 text-body-p text-neutral-400 sticky top-0 bg-neutral-1000">
          <div>Tipo</div>
          <div className="text-center">Aberto em</div>
          <div className="text-center">Situação</div>
          <div className="text-center">Avaliador</div>
          <div className="text-right">Ações</div>
        </div>

        {/* Linhas */}
        {requests.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-2 lg:grid grid-cols-5 lg:items-center p-4 border-b border-neutral-700/50 last:border-0 hover:bg-neutral-900 rounded transition-colors"
          >
            <div>
              <span className="lg:hidden text-neutral-50">Tipo da Solicitação</span>

              <p className="text-neutral-200">
                {item.type == 'EDIT_BELT'
                  ? 'Edição de Faixa'
                  : 'Criação de Faixa'}
              </p>
            </div>

            <div className="lg:text-center text-neutral-200">
              <span className="lg:hidden text-neutral-50">Aberto em</span>

              <p>{formatDateString(item.creationDate)}</p>
            </div>

            <div className="flex flex-col lg:flex-row lg:justify-center">
              <span className="lg:hidden text-neutral-50">Situação</span>

              <StatusBadge status={item.status} />
            </div>

            <div className="flex flex-col lg:flex-row lg:justify-center">
              <span className="lg:hidden text-neutral-50">Avaliador</span>

              <p className="text-neutral-200">
                {item.reviewer ? item.reviewer.name : 'Nenhum'}
              </p>
            </div>

            <div className="flex flex-col lg:flex-row lg:justify-end gap-3">
              {item.status === 'PENDING' && (
                <Button
                  color="secondary"
                  corner="seconday"
                  className="flex gap-4"
                  title="Cancelar"
                  onClick={() => handleOpenCancelConfirmation(item.id)}
                >
                  <p className="lg:hidden">Cancelar</p>

                  <Ban />
                </Button>
              )}

              <Button
                color="secondary"
                corner="seconday"
                className="flex gap-4"
                title="Visualizar"
                onClick={() => handleOpenView(item)}
              >
                <p className="lg:hidden">Visualizar</p>
                <Eye />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex-1"></div>

      <Pagination page={page} pages={totalPages} onChangePage={onChangePage} />
    </>
  )
}

function AllRequestsTab({ searchPage, onChangePage }: TabProps) {
  const { data, isLoading } = useAdminRequestsData(searchPage)

  const [viewRequest, setViewRequest] = useState<undefined | RequestModel>(
    undefined,
  )

  const [approveRequest, setApproveRequest] = useState<
    undefined | RequestModel
  >(undefined)

  const [rejectRequest, setRejectRequest] = useState<undefined | RequestModel>(
    undefined,
  )

  function handleOpenView(request: RequestModel) {
    setViewRequest(request)
  }

  function handleCloseView() {
    setViewRequest(undefined)
  }

  function handleOpenApproveRequest(request: RequestModel) {
    setApproveRequest(request)
  }

  function handleCloseApproveRequest() {
    setApproveRequest(undefined)
  }

  function handleOpenRejectRequest(request: RequestModel) {
    setRejectRequest(request)
  }

  function handleCloseRejectRequest() {
    setRejectRequest(undefined)
  }

  if (isLoading) {
    return (
      <>
        <LoadingSpinner />
      </>
    )
  }

  if (!data) {
    return null
  }

  const requests = data.data
  const { page, totalPages } = data.meta

  return (
    <>
      <ViewRequestModal request={viewRequest} onClose={handleCloseView} />

      <ApproveRequestModal
        request={approveRequest}
        onClose={handleCloseApproveRequest}
      />

      <RejectRequestModal
        request={rejectRequest}
        onClose={handleCloseRejectRequest}
      />

      <div className="bg-neutral-1000 border border-neutral-950 rounded-xl overflow-x-hidden">
        {/* Cabeçalho */}
        <div className="hidden lg:grid grid-cols-3 p-4 min-w-[450px] border-b border-neutral-950 text-body-p text-neutral-400 sticky top-0 bg-neutral-1000">
          <span>Tipo da Solicitação</span>
          <span>Aluno(a)</span>
          <span className="text-right pr-6">Ações</span>
        </div>

        {/* Linhas */}
        {requests.map((a, i) => (
          <div
            key={i}
            className="flex flex-col gap-2 lg:grid grid-cols-1 md:grid-cols-3 lg:items-center p-4 border-b border-neutral-950 hover:bg-neutral-900 rounded"
          >
            <div className="flex flex-col lg:flex-row lg:justify-start">
              <span className="lg:hidden">Tipo da Solicitação</span>
              <div className="text-neutral-200">
              {a.type == 'EDIT_BELT' ? 'Edição de Faixa' : 'Criação de Faixa'}
            </div>
            </div>

<div className="flex flex-col lg:flex-row lg:justify-start">
              <span className="lg:hidden">Aluno(a)</span>

              <p className='text-neutral-200'>
                {a.requester?.name ?? 'Usuário'}
              </p>
            </div>

            <div className="flex flex-col lg:flex-row lg:justify-end gap-3">
              <Button
                color="secondary"
                corner="seconday"
                className="flex gap-4"
                onClick={() => handleOpenApproveRequest(a)}
              >
                <p className='lg:hidden'>
                  Aprovar
                </p>

                <Check />
              </Button>

              <Button
                color="secondary"
                corner="seconday"
                className="flex gap-4"
                onClick={() => handleOpenRejectRequest(a)}
              >
                <p className='lg:hidden'>
                  Negar
                </p>

                <Ban />
              </Button>

              <Button
                color="secondary"
                corner="seconday"
                className="flex gap-4"
                onClick={() => handleOpenView(a)}
              >
                <p className='lg:hidden'>
                  Visualizar
                </p>

                <Eye />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex-1"></div>

      <Pagination page={page} pages={totalPages} onChangePage={onChangePage} />
    </>
  )
}
