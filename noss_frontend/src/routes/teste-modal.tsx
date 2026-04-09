import AddGraduation from '@/components/modal/create-belt'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/teste-modal')({
  component: QualquerTela,
})

function QualquerTela() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button onClick={() => setOpen(true)}>Abrir modal</button>

      <AddGraduation isOpen={open} onClose={() => setOpen(false)} />
    </>
  )
}
