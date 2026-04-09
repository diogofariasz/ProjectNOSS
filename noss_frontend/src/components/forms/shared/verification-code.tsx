import LoadingSpinner from '@/components/spinner'
import api from '@/lib/axios'
import type { RegisterSchema } from '@/schemas/register-schema'
import { useEffect, useRef, useState } from 'react'
import { useFormContext } from 'react-hook-form'

interface RecoverCodeConfirmaitonStepProps {
  endpoint: string
}

export default function CodeConfirmaitonStep({
  endpoint,
}: RecoverCodeConfirmaitonStepProps) {
  const { formState, setValue, getValues } = useFormContext<RegisterSchema>()
  const { errors } = formState
  const [code, setCode] = useState('')

  const [sending, setSending] = useState(false)

  const hasSentRef = useRef(false)

  async function sendEmailVerification() {
    if (sending) return

    setSending(true)

    try {
      const email = getValues('email')
      await api.post(endpoint, { email })

      console.log('Verification email sent:', email, new Date().toISOString())
    } catch (err: any) {
      console.error('Erro ao enviar verificação:', err)
    } finally {
      setSending(false)
    }
  }

  useEffect(() => {
    if (hasSentRef.current) return

    hasSentRef.current = true

    sendEmailVerification()
  }, [])

  return (
    <>
      {sending && (
        <div className="absolute top-0 left-0 w-full h-full bg-neutral-1000/30 z-10">
          <LoadingSpinner size={50} />
        </div>
      )}

      <div className="relative flex justify-center">
        <input
          type="text"
          inputMode="numeric"
          maxLength={6}
          value={code}
          onChange={(e) => {
            const value = e.target.value.replace(/\D/g, '')
            setCode(value)
            setValue('code', value)
          }}
          className="absolute inset-0 w-full h-full opacity-0 cursor-text"
          autoFocus
        />

        <div className="flex gap-2 w-full max-w-md mx-auto">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className={`
        flex-1 aspect-square
        rounded-lg
        flex items-center justify-center
        font-medium
        text-xl sm:text-2xl md:text-3xl

        transition-all duration-200
        bg-neutral-900
        ${code[i] ? 'text-white' : 'text-neutral-600'}
        ${code.length === i ? 'shadow-[0_0_6px_rgba(42,42,63,0.25)] scale-105' : ''}
      `}
            >
              {code[i] ?? ''}
            </div>
          ))}
        </div>
      </div>

      <div onClick={() => sendEmailVerification()} className="self-start">
        <p className="text-neutral-400 font-lato text-label-g cursor-pointer">
          Reenviar código
        </p>
      </div>

      {errors.code && (
        <p className="text-red-400 text-xs mt-1">{errors.code.message}</p>
      )}
    </>
  )
}
