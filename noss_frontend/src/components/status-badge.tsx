export const statusTypes = {
  PENDING: {
    text: 'text-[#af9431]',
    background: 'bg-[#e6d38e]',
    display: 'Pendente'
  },
  ACCEPTED: {
    text: 'text-[#2B5B23]',
    background: 'bg-[#B2BAB0]',
    display: 'Aceito'
  },
  REFUSED: {
    text: 'text-[#FF7272]',
    background: 'bg-[#E8C0C0]',
    display: 'Recusado'
  },
}

type StatusType = keyof typeof statusTypes

type StatusProps = {
  status: StatusType
}

export default function StatusBadge({ status }: StatusProps) {
  const { text, background, display } = statusTypes[status]

  return <div className={`flex items-center w-fit px-2 rounded-lg ${text} ${background}`}>
    <p className="text-2xl">•</p>
    <p>{display}</p>
  </div>
}
