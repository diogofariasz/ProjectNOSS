import Button from '@/components/button'
import { Link } from '@tanstack/react-router'
import logo from '@/../public/Logo.svg'

export default function NotFound() {
  return (
    <div className="py-10 px-[1em] lg:px-[5em] gap-[9.5em] flex-col flex">
      <header className="flex justify-between flex-row flex-wrap items-center">
        <div className="flex gap-2 ">
          <img src={logo} alt="Logo NOSS" className="h-[2.5em]" />
          <div className="font-lato text-header-g flex text-neutral-100">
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

      <div className="m-auto flex flex-col gap-6 max-w-[742px] justify-center items-center text-center leading-none">
        <p className="text-lato text-header-g text-neutral-50 ">Erro 404</p>
        <h1 className="text-lato text-display-g text-neutral-50">
          Página não encontrada
        </h1>
        <p className="text-lato text-header-p text-neutral-400">
          Não encontramos essa página. O endereço pode estar incorreto ou não
          existir mais. Volte para a página inicial ou use o menu.
        </p>
        <Link to="/">
          <Button color="primary">Voltar para o ínicio</Button>
        </Link>
      </div>
    </div>
  )
}
