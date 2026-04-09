import Button from '@/components/button'
import { createFileRoute, Link } from '@tanstack/react-router'
import '../styles.css'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="py-10 px-[1em] lg:px-[5em] gap-[9.5em] flex-col flex">
      <header className="flex justify-between flex-row flex-wrap items-center">
        <div className="flex gap-2 ">
          <img src=".\public\Logo.svg" alt="Logo NOSS" className="h-[2.5em]" />
          <div className="font-lato text-header-g flex text-neutral-100" translate="no">
            <p className="font-extralight">NO</p>
            <p className="font-bold italic ">SS</p>
          </div>
        </div>

        <div>
          <Link
            to="/auth/login"
            className="font-lato text-title-m text-neutral-100"
          >
            ENTRAR
          </Link>
        </div>
      </header>

      <main className="flex justify-between flex-col items-baseline">
        <div className="max-w-[49em]">
          <h1
            className="font-rubik bg-linear-to-r from-neutral-50 to-neutral-300
          bg-clip-text text-transparent leading-[1em] text-display-m sm:text-7xl lg:text-8xl md:text-8xl
          tracking-normal lg:tracking-[0.12em]"
          >
            PARA PROFESSORES E ALUNOS
          </h1>
        </div>

        <p className="max-w-[20em] font-lato-400 text-neutral-200 text-title-g lg:text-header-m ">
          Conectando professores e alunos em uma só plataforma.
        </p>
        <Link to='/auth/register'>
        <Button className="my-[25px]" color="primary">
          Fazer Parte
        </Button>
        </Link>
      </main>
    </div>
  )
}

export default Home
