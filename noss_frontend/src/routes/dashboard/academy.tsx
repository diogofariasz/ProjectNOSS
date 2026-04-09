import Belt from '@/components/belt'
import Header from '@/components/dashboard/header'
import Pagination from '@/components/pagination'
import LoadingSpinner from '@/components/spinner'
import { useAuth } from '@/hooks/auth/use-auth'
import { useProfileAcademyData } from '@/hooks/profile/use-profile-academy-data'
import { relativeTime } from '@/utils/age'

import { createFileRoute, useNavigate } from '@tanstack/react-router'
import z from 'zod'

const academySearchSchema = z.object({
  page: z.coerce.number().default(1),
})

export const Route = createFileRoute('/dashboard/academy')({
  component: RouteComponent,
  validateSearch: (search) => academySearchSchema.parse(search),
})

function RouteComponent() {
  return (
    <div className="h-dvh flex flex-col">
      <Header title="Academia" subtitle="Veja a ordem da academia" />

      <main className="p-6 flex-1 flex flex-col overflow-hidden">
        <AcademyTable />
      </main>
    </div>
  )
}

function AcademyTable() {
  const { page: searchPage } = Route.useSearch()
  const { data } = useProfileAcademyData(searchPage)
  const navigate = useNavigate({ from: Route.fullPath })
  const { id } = useAuth()

  if (!data) {
    return <LoadingSpinner />
  }

  const positions = data.data
  const { page, totalPages } = data.meta

  function handleChangePage(page: number) {
    navigate({ search: (prev) => ({ ...prev, page: page }) })
  }

  return (
    <>
      <div className="bg-neutral-1000 border border-neutral-950 rounded-xl overflow-y-scroll">
        {/* Cabeçalho da tabela (desktop) */}
        <div
          className="
            hidden xl:grid 
            grid-cols-[60px_260px_170px_170px_1fr]
            gap-4 items-center 
            py-2 px-4 
            border-b border-neutral-950
            text-body-p text-neutral-400
          "
        >
          <span>N°</span>
          <span>Aluno(a)</span>
          <span className="text-center">Última Graduação</span>
          <span className="text-center">Última Divisa</span>
          <span className="text-center">Faixa</span>
        </div>

        {/* Linhas / Cards */}
        {positions.map((a) => (
          <div
            key={a.position}
            className={`
                  border-b border-neutral-950
                  px-4 py-4
                  xl:grid 
                  xl:grid-cols-[60px_260px_170px_170px_1fr]
                  xl:gap-4
                  flex flex-col gap-4 ${a.id == id && "bg-neutral-900"}
                `}
          >
            {/* Número */}
            <div className="text-neutral-400">
              <span className="xl:hidden font-semibold text-color-neutral-300">
                Posição:
              </span>
              <p className="text-left xl:h-full xl:flex xl:items-center">
                #{a.position}
              </p>
            </div>

            {/* Aluno */}
            <div className="flex items-center gap-3">
              {/* <img src={a.profileURL} className="w-10 h-10 rounded-full" /> */}

              <div>
                <p className="font-medium text-neutral-50">{a.name}</p>
                {/* <p className="text-neutral-400 text-body-p">{a.usuario}</p> */}
              </div>
            </div>

            <div className="text-neutral-400">
              <span className="xl:hidden font-semibold text-color-neutral-300">
                Graduação:
              </span>
              <p className="text-left xl:h-full xl:flex xl:items-center xl:justify-center">
                {relativeTime(a.belt_date)}
              </p>
            </div>

            <div className="text-neutral-400">
              <span className="xl:hidden font-semibold text-neutral-300">
                Divisa:
              </span>
              <p className="text-left xl:h-full xl:flex xl:items-center xl:justify-center">
                {a.last_degree_date
                  ? relativeTime(a.last_degree_date)
                  : 'Nenhuma'}
              </p>
            </div>

            {/* Faixa */}
            <div className="flex flex-col xl:block">
              <span className="xl:hidden font-semibold text-neutral-300 mb-1">
                Faixa:
              </span>

              <div className="flex xl:justify-start justify-center w-full">
                <Belt color={a.color} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex-1"></div>

      <Pagination
        page={page}
        pages={totalPages}
        onChangePage={handleChangePage}
      />
    </>
  )
}
