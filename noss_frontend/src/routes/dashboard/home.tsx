import Belt from '@/components/belt'
import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

import details from '@/assets/images/details.svg'
import profile from '@/assets/images/profile.svg'

import Button from '@/components/button'
import LoadingSpinner from '@/components/spinner'

import { formatDateString } from '@/schemas/date-schema'
import { Pen, Plus } from 'lucide-react'

import { Input } from '@/components/input/input'
import InputWrapper from '@/components/input/input-wrapper'
import { TextArea } from '@/components/input/textarea'

import { DateMaskInput } from '@/components/input/masks/date-mask-input'
import { PhoneMaskInput } from '@/components/input/masks/phone-mask-input'
import CreateBeltModal from '@/components/modal/create-belt'
import EditBeltModal from '@/components/modal/edit-belt'
import { useAdminBeltsData } from '@/hooks/admin/use-admin-belts-data'
import { useAdminInformationData } from '@/hooks/admin/use-admin-information-data'
import { useProfileBeltsData } from '@/hooks/profile/use-profile-belts-data'
import {
  informationSchema,
  useProfileInformationData,
  type InformationSchemaType,
} from '@/hooks/profile/use-profile-information-data'
import { useProfileInformationUpdate } from '@/hooks/profile/use-profile-information-update'
import type { BeltModel } from '@/models/belt-model'
import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'

export const Route = createFileRoute('/dashboard/home')({
  component: RouteComponent,
})

function RouteComponent() {
  const beltsData = useProfileBeltsData()
    const informationData = useProfileInformationData()

  return <ProfilePage informationData={informationData} beltsData={beltsData} canEdit={true} />
}

const tabs = [
  {
    display: 'Graduação',
  },
  {
    display: 'Informações',
  },
] as const

interface ProfilePageProps {
  beltsData: ReturnType<typeof useProfileBeltsData>
  informationData: ReturnType<typeof useProfileInformationData>
  canEdit: boolean
}

export function ProfilePage({ beltsData, informationData, canEdit }: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState(0)

  const { data } = beltsData

  let lastBelt = null
  let lastDegree = null

  if (data) {
    lastBelt = data[0]
    lastDegree =  lastBelt.degrees.length > 0 ? lastBelt.degrees[lastBelt.degrees.length - 1] : null
  }

  if (data) {
    lastBelt = data[0]
    lastDegree =
      lastBelt.degrees.length > 0
        ? lastBelt.degrees[lastBelt.degrees.length - 1]
        : null
  }

  return (
    <div className="text-neutral-50 p-8 font-sans">
      <div className="rounded-2xl p-6 mb-8 flex flex-col md:flex-row items-center gap-6 border border-neutral-950 shadow-sm bg-neutral-1000 relative">
        <img src={profile} alt="Foto de perfil" />

        <div className="flex flex-col items-center md:block">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-neutral-50">
              {informationData.data?.name}
            </h1>
          </div>

          <p className="text-sm text-neutral-600 mt-1">
            Última divisa em{' '}
            {lastDegree
              ? formatDateString(lastDegree?.date)
              : lastBelt
                ? formatDateString(lastBelt?.date)
                : '??/??/????'}
          </p>

          <p className="text-sm text-neutral-600">
            Última graduação em{' '}
            {lastBelt?.date ? formatDateString(lastBelt?.date) : '??/??/????'}
          </p>
        </div>

        <img src={details} className="absolute right-0 bottom-0" alt="" />
      </div>

      <div className="flex gap-8 border-b border-neutral-950 mb-8 sticky top-0 left-0 bg-neutral-1100 z-20 pt-4">
        {tabs.map((tab, index) => {
          return (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`pb-3 text-sm font-medium transition-colors relative top-px cursor-pointer ${
                activeTab === index
                  ? 'text-neutral-50 border-b-2 border-neutral-50'
                  : 'text-gray-400 hover:text-neutral-600'
              }`}
            >
              {tab.display}
            </button>
          )
        })}
      </div>

      {activeTab == 0 ? (
        <GraduationTab beltsData={beltsData} canEdit={canEdit} />
      ) : (
        <InformationTab informationData={informationData} canEdit={canEdit} />
      )}
    </div>
  )
}

function GraduationTab({
  beltsData,
  canEdit,
}: {
  beltsData: ReturnType<typeof useProfileBeltsData>
  canEdit: boolean
}) {
  const [selectedBelt, setSelectedBelt] = useState<BeltModel | undefined>(
    undefined,
  )
  const [isCreateBeltOpen, setCreateBeltOpen] = useState(false)

  const { data } = beltsData

  if (!data) {
    return (
      <div>
        <LoadingSpinner />
      </div>
    )
  }

  const lastBelt = data[0]

  return (
    <div className="space-y-8">
      <EditBeltModal
        belt={selectedBelt}
        onClose={() => setSelectedBelt(undefined)}
      />

      <CreateBeltModal
        isOpen={isCreateBeltOpen}
        onClose={() => setCreateBeltOpen(false)}
      />

      <section className="bg-neutral-1000 rounded-xl p-6 border border-neutral-950 shadow-sm">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-lg font-semibold text-neutral-200">Atual</h2>

          {canEdit && (
            <Button
              onClick={() => setSelectedBelt(lastBelt)}
              color="secondary"
              corner="seconday"
              className="transition-colors"
            >
              <Pen />
            </Button>
          )}
        </div>

        <div className="flex flex-col xl:flex-row gap-10 items-stretch w-full">
          <Belt className="xl:max-w-xl" color={lastBelt.color}>
            <p>
              Tornou-se em:
              <br />
              {formatDateString(lastBelt.date)}
            </p>
          </Belt>

          <div>
            <p className="text-sm text-neutral-400 mb-3">Divisas:</p>
            <div className="flex gap-6 overflow-x-auto pb-2 flex-col md:flex-row">
              {lastBelt.degrees.length === 0 ? (
                <p>Nenhuma</p>
              ) : (
                lastBelt.degrees.map((grau, index) => (
                  <div
                    key={grau.id}
                    className="flex items-center gap-3 min-w-max"
                  >
                    <div className="w-10 h-10 border border-neutral-600 rounded flex items-center justify-center text-lg text-neutral-400 font-medium">
                      {index + 1}ª
                    </div>

                    <div className="flex flex-col justify-center">
                      <span className="text-sm text-neutral-50 font-medium">
                        Adquirido em
                      </span>
                      <span className="text-xs text-neutral-500 mt-0.5">
                        {formatDateString(grau.date)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-neutral-1000 rounded-xl p-6 border border-neutral-950 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-neutral-200">
            Minhas faixas
          </h2>

          <div className="flex gap-4">
            { canEdit && <Button
              color="secondary"
              corner="seconday"
              onClick={() => setCreateBeltOpen(true)}
            >
              <Plus />
            </Button> }
          </div>
        </div>

        <div className="grid-cols-3 text-sm text-neutral-400 pb-4 mb-2 px-2 font-medium hidden xl:grid">
          <div>Faixa</div>
          <div className="text-center">Data</div>

          <div className="text-right">Ações</div>
        </div>

        <div className="space-y-1">
          {data.map((item) => (
            <div
              key={item.id}
              className="border-b border-neutral-700/50 last:border-0"
            >
              <div className="w-full flex flex-col xl:items-center gap-4 xl:grid grid-cols-3 py-4 hover:bg-neutral-900 rounded px-2 transition-colors">
                <div>
                  <span className="xl:hidden">Faixa</span>

                  <Belt color={item.color} />
                </div>

                <div className="xl:text-center text-sm text-neutral-300">
                  <span className="xl:hidden text-neutral-50">Data</span>

                  <p>{formatDateString(item.date)}</p>
                </div>

                <div className="flex justify-end gap-3">
                  {canEdit && (
                    <Button
                      color="secondary"
                      corner="seconday"
                      className="w-full flex gap-4 xl:w-fit"
                      title="Editar"
                      onClick={() => setSelectedBelt(item)}
                    >
                      <p className="xl:hidden">Editar</p>

                      <Pen />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function InformationTab({
  informationData,
  canEdit,
}: {
  informationData: ReturnType<typeof useProfileInformationData>
  canEdit: boolean
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty, dirtyFields },
  } = useForm({
    resolver: zodResolver(informationSchema),
  })

  const { data } = informationData

  useEffect(() => {
    handleCancel()
  }, [data, reset])

  const queryClient = useQueryClient()
  const { mutate, isPending } = useProfileInformationUpdate()

  function onSubmit(formData: InformationSchemaType) {
    if (!data) return

    const dirtyData: Partial<InformationSchemaType> = {}

    Object.keys(dirtyFields).forEach((key) => {
      dirtyData[key as keyof InformationSchemaType] =
        formData[key as keyof InformationSchemaType]
    })

    mutate(dirtyData, {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ['information-data'],
        })
      },
    })
  }

  function handleCancel() {
    if (!data) return

    reset(data)
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500"
    >
      <section className="bg-neutral-1000 rounded-xl p-8 border border-neutral-950 shadow-sm text-left">
        <h2 className="text-base font-medium text-white-400 mb-6">
          Informações Pessoais
        </h2>

        <div className="space-y-5 flex flex-col gap-2">
          <InputWrapper label="Nome Completo">
            <Input
              size="full"
              disabled={true}
              placeholder="Insira seu nome completo"
              {...register('name')}
            />
          </InputWrapper>

          <div className="flex flex-col md:flex-row gap-5 w-full">
            <InputWrapper label="Data de Nascimento">
              <DateMaskInput
                name="birth"
                placeholder="Sua data de nascimento"
                size="full"
                disabled={true}
                register={register}
              />
            </InputWrapper>

            <InputWrapper label="Número de telefone" error={errors.contact}>
              <PhoneMaskInput
                name="contact"
                placeholder="Seu número de telefone"
                size="full"
                disabled={!canEdit}
                register={register}
              />
            </InputWrapper>
          </div>

          <InputWrapper label="Alergias e medicamentos">
            <TextArea
              placeholder="Informações médicas (Medicações ou alergias)"
              rows={4}
              disabled={!canEdit}
              {...register('medicationOrAllergy')}
            />
          </InputWrapper>

          <div className="flex flex-col md:flex-row gap-5 w-full">
            <InputWrapper label="Nome do responsável">
              <Input
                size="full"
                disabled={!canEdit}
                placeholder="Nome completo do responsável"
                {...register('responsibleName')}
              />
            </InputWrapper>

            <InputWrapper label="Número do responsável">
              <PhoneMaskInput
                size="full"
                disabled={!canEdit}
                name="responsibleContact"
                placeholder="Número do responsável"
                register={register}
              />
            </InputWrapper>
          </div>
        </div>
      </section>

      {canEdit && (
        <div className="flex justify-end gap-3 pt-2">
          <Button
            disabled={!isDirty}
            color="secondary"
            corner="seconday"
            type="button"
            onClick={handleCancel}
          >
            Cancelar
          </Button>

          <Button
            disabled={isPending || !isDirty}
            color="primary"
            corner="seconday"
            type="submit"
            className="w-[150px]"
          >
            {isPending ? <LoadingSpinner /> : <p>Salvar alterações</p>}
          </Button>
        </div>
      )}
    </form>
  )
}

export default ProfilePage
