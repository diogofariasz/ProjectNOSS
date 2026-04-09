const colorsData = {
  WHITE: {
    background: 'bg-white',
    strip: 'bg-neutral-1100',
    title: 'text-neutral-900',
    subtitle: 'text-neutral-500',
    display: 'Branca',
  },
  GRAY: {
    background: 'bg-[#5F5F5F]',
    strip: 'bg-neutral-1100',
    title: 'text-white',
    subtitle: 'text-neutral-300',
    display: 'Cinza',
  },
  YELLOW: {
    background: 'bg-[#FFFF00]',
    strip: 'bg-neutral-1100',
    title: 'text-neutral-900',
    subtitle: 'text-neutral-800',
    display: 'Amarela',
  },
  ORANGE: {
    background: 'bg-[#FE9900]',
    strip: 'bg-neutral-1100',
    title: 'text-neutral-900',
    subtitle: 'text-neutral-50',
    display: 'Laranja',
  },
  GREEN: {
    background: 'bg-[#2B5B23]',
    strip: 'bg-neutral-1100',
    title: 'text-white',
    subtitle: 'text-neutral-300',
    display: 'Verde',
  },
  BLUE: {
    background: 'bg-[#0001FC]',
    strip: 'bg-neutral-1100',
    title: 'text-white',
    subtitle: 'text-neutral-300',
    display: 'Azul',
  },
  PURPLE: {
    background: 'bg-[#81007F]',
    strip: 'bg-neutral-1100',
    title: 'text-white',
    subtitle: 'text-neutral-300',
    display: 'Roxa',
  },
  BROWN: {
    background: 'bg-[#53382C]',
    strip: 'bg-neutral-1100',
    title: 'text-white',
    subtitle: 'text-neutral-300',
    display: 'Marrom',
  },
  BLACK: {
    background: 'bg-black',
    strip: 'bg-[#FF4753]',
    title: 'text-white',
    subtitle: 'text-neutral-300',
    display: 'Preta',
  },
} as const

export type BeltColor = keyof typeof colorsData

interface BeltProps {
  color: BeltColor
  children?: React.ReactNode
  className?: string,
}

export default function Belt({ color, children, className }: BeltProps) {
  const { background, strip, title, subtitle, display } = colorsData[color]

  return (
    <div className={`dark w-full flex flex-col justify-center relative p-2 rounded-[5px] min-h-12 ${background} ${className}`}>
      <p className={`font-lato text-2xl ${title}`}>Faixa {display}</p>

      {children && (
        <div className={`font-lato text-body-g ${subtitle}`}>{children}</div>
      )}

      <div
        className={`rounded-[5px] w-[100px] h-full absolute right-8 top-0 ${strip}`}
      />
    </div>
  )
}
