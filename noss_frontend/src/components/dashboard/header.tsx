type HeaderProps = {
  title: string
  subtitle: string
}

export default function Header({ title, subtitle }: HeaderProps) {
  return (
    <header className="border-b border-neutral-950 flex flex-col gap-1 p-10">
      <h1 className="text-4xl text-header-g  font-semibold">{title}</h1>

      <p className="text-title-g text-neutral-400">{subtitle}</p>
    </header>
  )
}
