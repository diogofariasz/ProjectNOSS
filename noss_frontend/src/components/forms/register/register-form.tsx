import { registerSchema, type RegisterSchema } from '@/schemas/register-schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { FormProvider, useForm, type UseFormReturn } from 'react-hook-form'

import logo from '@/assets/images/logo.svg'
import api from '@/lib/axios'
import { convertDatesDeep } from '@/schemas/date-schema'
import { calculateAge } from '@/utils/age'
import { Link } from '@tanstack/react-router'
import { useState } from 'react'

import ProgressBar from '@/components/progress-bar'
import CodeConfirmaitonStep from '../shared/verification-code'
import BeltInformationStep from './steps/belt-info'
import LoginInformationStep from './steps/login-info'
import MedicationInformationStep from './steps/medication-info'
import ParentalInformationStep from './steps/parental-info'
import PersonalInformationStep from './steps/personal-info'
import Button from '@/components/button'
import LoadingSpinner from '@/components/spinner'
import { useAuth } from '@/hooks/auth/use-auth'

type Fields = {
  fields: (keyof RegisterSchema)[]
  assert?: (form: UseFormReturn<RegisterSchema>) => boolean
}

const stepsData: Fields[] = [
  { fields: ['email', 'password'] },
  { fields: ['name', 'contact', 'birth'] },
  {
    fields: ['responsibleName', 'responsibleContact'],
    assert: assertResponsibles,
  },
  { fields: ['medicationOrAllergy'] },
  {
    fields: ['lastBelt', 'lastBeltDate', 'firstBeltDate', 'lastBeltDegrees'],
    assert: assertFirstBeltDate,
  },
  { fields: ['code'] },
]

function assertResponsibles(form: UseFormReturn<RegisterSchema>): boolean {
  const birth = form.getValues('birth')
  if (!birth) return true

  const age = calculateAge(birth)
  if (age >= 18) return true

  const responsibleName = form.getValues('responsibleName')?.trim()
  const responsibleContact = form.getValues('responsibleContact')?.trim()

  let isValid = true

  if (!responsibleName) {
    form.setError('responsibleName', {
      type: 'manual',
      message: 'O nome do responsável é obrigatório.',
    })
    isValid = false
  }

  if (!responsibleContact) {
    form.setError('responsibleContact', {
      type: 'manual',
      message: 'O contato do responsável é obrigatório.',
    })
    isValid = false
  }

  return isValid
}

function assertFirstBeltDate(form: UseFormReturn<RegisterSchema>): boolean {
  const lastBelt = form.getValues('lastBelt')

  if (lastBelt !== 'WHITE') {
    const firstBeltDate = form.getValues('firstBeltDate')

    if (!firstBeltDate) {
      form.setError('firstBeltDate', {
        type: 'manual',
        message: 'Informe a data de quando começou a treinar.',
      })
      return false
    }
  }

  return true
}

export default function RegisterForm() {
  const { login } = useAuth()

  const [step, setStep] = useState(0)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  const form = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
  })

  const lastStep = stepsData.length - 1
  const isLastStep = step == lastStep

  const incrementStep = () => setStep((p) => p + 1)

  const handleSubmitRegister = form.handleSubmit((data) => {
    if (sending) return

    setSending(true)

    const parsed = convertDatesDeep({
      ...data,
      password: data.password.value,
    })

    console.log(parsed)

    async function handleSignUP() {
      try {
        console.log('Enviando: ', parsed)
        await api.post('/auth/signup', parsed)

        await login({
          email: parsed.email,
          password: parsed.password,
        })
      } catch (error) {
        let message = 'Ocorreu um erro inesperado.'

        if (error && typeof error === 'object' && 'response' in error) {
          const err = error as any
          message = err.response?.data?.message ?? message
        }

        setError(message)

        console.log('Erro no envio de: ', parsed, error)
      } finally {
        setSending(false)
      }
    }

    handleSignUP()
  })

  async function handleGoToNextStep() {
    const stepData = stepsData[step]

    const isValid = await form.trigger(stepData.fields, {
      shouldFocus: true,
    })

    if (!isValid) return

    const assertFunction = stepData.assert

    if (assertFunction) {
      if (!assertFunction(form)) return
    }

    if (isLastStep) handleSubmitRegister()
    else incrementStep()
  }

  return (
    <FormProvider {...form}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          handleGoToNextStep()
        }}
        className="flex flex-col gap-6 w-full max-w-[616px] bg-neutral-950 my-10 px-6 sm:px-12 md:px-20 py-10 sm:py-16 md:py-20 rounded-[15px]"
      >
        <div className="w-full flex justify-center">
          <ProgressBar goal={lastStep} completed={step} />
        </div>

        <div className="self-center flex flex-col items-center">
          <img src={logo} alt="Logo" className="w-24" />

          <h1 className="text-neutral-50 text-header-g">Criar Conta</h1>
          <p className="text-neutral-400 text-title-m">
            Digite seus dados para começarmos.
          </p>
        </div>

        {error && (
          <div className="text-red-800 w-full p-4 bg-red-400 border-red-800 border-2 rounded-[5px]">
            <p>{error}</p>
          </div>
        )}

        {step == 0 && <LoginInformationStep />}
        {step == 1 && <PersonalInformationStep />}
        {step == 2 && <ParentalInformationStep />}
        {step == 3 && <MedicationInformationStep />}
        {step == 4 && <BeltInformationStep />}
        {step == 5 && <CodeConfirmaitonStep endpoint='auth/verification' />}

        <div className="flex gap-4">
          <Button size="full" type="submit">
            {isLastStep ? sending ? <LoadingSpinner /> : 'Concluir' : 'Próximo'}
          </Button>
        </div>

        <div className="text-body-g text-white flex gap-1 self-center">
          <p className="font-light">Já possui conta?</p>
          <Link to="/auth/login">Entrar</Link>
        </div>
      </form>
    </FormProvider>
  )
}
