import profile from '@/assets/images/profile.svg'
import type { Student } from '@/hooks/admin/use-admin-studants'
import { formatDateString } from '@/schemas/date-schema'
import { Link } from '@tanstack/react-router'
import { ExternalLink } from 'lucide-react'

type CardUserProps = {
  student: Student
  page: number
}

export default function CardUser({ student, page }: CardUserProps) {
  return (
    <>
      <div id={`card-${student.id}`} className="bg-neutral-1000 rounded-[5px] border-neutral-950 border-2 flex flex-col items-center w-full max-w-[200px] lg:max-w-[400px] gap-4 pt-4">
        <div className="flex flex-col items-center justify-center gap-2 flex-1">
          <img src={profile} alt="Foto de perfil" />
          
          <div className="flex flex-col items-center lg:items-start p-2">
            <div className="flex gap-2  ">
              <h1 className="text-lato text-header-p text-neutral-100">
                {student.name}
              </h1>
            </div>
            
            <p className="text-sm text-gray-400">{formatDateString(student.birth)}</p>
            
            <p className="text-sm text-gray-400">{student.email}</p>
          </div>
        </div>

        <div className=" py-[9px] border-neutral-950 border-t-2 w-full flex flex-col items-center">
          <Link
            to="/dashboard/users/$id/profile"
            params={{ id: `${student.id}` }}
            search={{ page: page }}
          >
            <p className="text-lato text-neutral-50 text-title-g hover:text-neutral-200 cursor-pointer p-1 flex gap-1 items-center ">
              Visualizar perfil <ExternalLink />
            </p>
          </Link>
        </div>
      </div>
    </>
  )
}
