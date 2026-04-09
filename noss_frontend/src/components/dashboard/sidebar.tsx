import { useAuth } from '@/hooks/auth/use-auth'
import { Link } from '@tanstack/react-router'
import {
  Bell,
  ChevronLast,
  ChevronRight,
  Dumbbell,
  Home,
  LogOut,
  Users,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { tv } from 'tailwind-variants'

const buttons = [
  {
    to: '/dashboard/home',
    label: 'Meu Perfil',
    icon: Home,
    adminOnly: false,
  },
  {
    to: '/dashboard/requests',
    label: 'Solicitações',
    icon: Bell,
    adminOnly: false,
  },
  {
    to: '/dashboard/academy',
    label: 'Academia',
    icon: Dumbbell,
    adminOnly: false,
  },
  {
    to: '/dashboard/users',
    label: 'Alunos',
    icon: Users,
    adminOnly: true,
  },
] as const

const sidebar = tv({
  base: 'leading-none hover:text-neutral-400 rounded-lg cursor-pointer transition',
  variants: {
    active: {
      true: 'text-neutral-50 bg-neutral-1000 p-3',
      false: 'text-neutral-700 p-3',
    },
  },
  defaultVariants: {
    active: false,
  },
})

export default function SideBar() {
  const [isOpen, setIsOpen] = useState(true)
  const [isVisibleMobile, setIsVisibleMobile] = useState(false)

  const { logout } = useAuth()
  const { isAdmin } = useAuth()

  return (
    <>
      <div
        onClick={() => setIsVisibleMobile(true)}
        className="flex justify-center items-center w-10 h-full absolute top-1/2 -left-3 -translate-y-1/2 z-30 rounded-xl"
      >
        <ChevronRight />
      </div>

      <div
        data-visibility={isVisibleMobile}
        className="
          absolute
        
          data-[visibility=true]:w-full
          data-[visibility=true]:bg-black/50
          md:data-[visibility=true]:w-fit

          z-30 md:static
          data-[visibility=false]:hidden
          md:data-[visibility=false]:flex
        "
      >
        <aside
          data-open={isOpen}
          className="
            group
            w-24 data-[open=true]:w-70
            gap-[42px] py-10 px-5 border-r border-neutral-950 flex flex-col  
            h-dvh bg-neutral-1100 overflow-hidden transition-all duration-500
         "
        >
          <div className="pb-5 gap-3 border-b border-neutral-950 flex flex-col">
            <div
              onClick={() => setIsOpen(!isOpen)}
              className="
                hidden
                md:block

                leading-none hover:text-neutral-400 hover:bg-neutral-950 
                self-end rounded-lg cursor-pointer text-neutral-50 font-lato text-title-g
              "
            >
              <ChevronLast
                className="transition duration-500 group-data-[open=true]:rotate-180"
                size={24}
              />
            </div>

            <div
              onClick={() => setIsVisibleMobile(false)}
              className="
                block
                md:hidden

                leading-none hover:text-neutral-400 hover:bg-neutral-950 
                self-end rounded-lg cursor-pointer text-neutral-50 font-lato text-title-g
             "
            >
              <X
                className="transition duration-500 group-data-[open=true]:rotate-180"
                size={24}
              />
            </div>

            <div className="flex items-center select-none">
              <img src="/Logo.svg" alt="Nó de faixa" className="h-[42px]" />

              <div
                className="
                  hidden group-data-[open=true]:flex 
                  font-lato text-header-g leading-none text-neutral-100 ml-2
                "
              >
                <p className="font-extralight">NO</p>
                <p className="font-bold italic">SS</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col h-dvh justify-between">
            <div className="flex flex-col w-full gap-3">
              {buttons.map(({ to, label, icon: Icon, adminOnly }) => (
                (adminOnly && isAdmin || !adminOnly) &&
                <Link
                  key={to}
                  to={to}
                  search={ { page: 1 } }
                  onClick={() => setIsVisibleMobile(false)}
                  inactiveProps={{ className: sidebar({ active: false }) }}
                  activeProps={{ className: sidebar({ active: true }) }}
                  className="
                    select-none
                    flex items-center gap-2 font-lato text-title-g
                    justify-center group-data-[open=true]:justify-start
                  "
                >
                  <Icon size={24} />

                  <p className="hidden group-data-[open=true]:block">{label}</p>
                </Link>
              ))}
            </div>

            <div
              onClick={logout}
              className="
                select-none
                flex p-3 rounded-lg cursor-pointer gap-2 items-center 
                justify-center text-[#FF999F] font-lato text-title-g
                group-data-[open=true]:justify-start
              "
            >
              <LogOut size={24} />
              <p className="hidden group-data-[open=true]:block">Sair</p>
            </div>
          </div>
        </aside>
      </div>
    </>
  )
}
