type ModalProps = {
  children?: React.ReactNode
  className?: string
}

export default function Modal({ children, className }: ModalProps) {
  return (
    <div className="fixed inset-0 bg-neutral-1100/60 backdrop-blur-sm z-40 min-h-dvh overflow-y-auto">
      <div className="min-h-dvh flex items-center justify-center p-4">
        <div
          className={`md:min-w-[505px] min-w-full max-w-[505px] md:max-w-[505px] bg-neutral-1000 border border-neutral-950 p-6 rounded-[15px] flex flex-col ${className}`}
        >
          {children}
        </div>
      </div>
    </div>
  )
}