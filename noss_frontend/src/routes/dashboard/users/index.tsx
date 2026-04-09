import CardUser from '@/components/card-user'
import Header from '@/components/dashboard/header'
import Pagination from '@/components/pagination'
import LoadingSpinner from '@/components/spinner'
import { useAdminStudentsData } from '@/hooks/admin/use-admin-studants'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import z from 'zod'

export const usersSearchSchema = z.object({
  page: z.coerce.number().default(1),
})

export const Route = createFileRoute('/dashboard/users/')({
  component: RouteComponent,
  validateSearch: (search) => usersSearchSchema.parse(search),
})

function RouteComponent() {
  const { page: searchPage } = Route.useSearch()

  const { data } = useAdminStudentsData(searchPage)
  const navigate = useNavigate({ from: Route.fullPath })
  if (!data) {
    return <LoadingSpinner />
  }

  function handleChangePage(page: number) {
    navigate({ search: (prev) => ({ ...prev, page: page }) })
  }

  const students = data.data
  const { page, totalPages } = data.meta

  return (
    <div className="h-dvh flex flex-col">
      <Header
        title="Alunos"
        subtitle="Confira os alunos matriculados na academia"
      />

      <main className="pb-6 flex-1 flex flex-col overflow-hidden">
        <div className="overflow-y-scroll pt-6">
          <div className="flex gap-y-4 justify-center-safe gap-4 flex-row flex-wrap">
            {students.map((student) => (
              <CardUser key={student.id} student={student} page={page} />
            ))}
          </div>
        </div>

        <div className="flex-1"></div>

        <Pagination
          onChangePage={handleChangePage}
          page={page}
          pages={totalPages}
        />
      </main>
    </div>
  )
}
