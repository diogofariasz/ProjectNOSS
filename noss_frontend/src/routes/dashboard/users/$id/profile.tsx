import Button from '@/components/button'

import { useAdminBeltsData } from '@/hooks/admin/use-admin-belts-data'
import { useAdminInformationData } from '@/hooks/admin/use-admin-information-data'
import { useAdminToggleRole } from '@/hooks/admin/use-admin-toggle-role'
import { useQueryClient } from '@tanstack/react-query'
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import { usersSearchSchema } from '..'
import ProfilePage from '../../home'

export const Route = createFileRoute('/dashboard/users/$id/profile')({
  component: RouteComponent,
  validateSearch: (search) => usersSearchSchema.parse(search),
})

function RouteComponent() {
  const { id } = Route.useParams()
  const { page: searchPage } = Route.useSearch()

  const beltsData = useAdminBeltsData(id)
  const informationData = useAdminInformationData(id)

  const { mutate, isPending } = useAdminToggleRole()

  const queryClient = useQueryClient()

  return (
    <>
      <div className="p-8 -mb-8 flex justify-between">
        <Link
          to="/dashboard/users"
          search={{ page: searchPage }}
          hash={`card-${id}`}
        >
          <Button corner="seconday">
            <ArrowLeft />
          </Button>
        </Link>

        <Button
          corner="seconday"
          disabled={isPending}
          onClick={() =>
            mutate(
              { id },
              {
                onSuccess: () => {
                  queryClient.invalidateQueries({
                    queryKey: ['admin-information-data', id],
                  })
                },
              },
            )
          }
        >
          {(informationData?.data?.role || 'NORMAL') === 'NORMAL'
            ? 'Tornar Admin'
            : 'Remover Admin'}
        </Button>
      </div>

      <ProfilePage
        informationData={informationData}
        beltsData={beltsData}
        canEdit={false}
      />
    </>
  )
}
