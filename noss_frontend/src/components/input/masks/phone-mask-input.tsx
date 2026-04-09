import { Phone } from 'lucide-react'
import React from 'react'
import type { FieldValues, Path, UseFormRegister } from 'react-hook-form'
import { useHookFormMask } from 'use-mask-input'
import Input from '../input'

interface PhoneMaskInputProps<T extends FieldValues>
  extends Omit<React.ComponentProps<typeof Input>, 'icon'> {
  name: Path<T>
  register: UseFormRegister<T>
}

export function PhoneMaskInput<T extends FieldValues>({
  name,
  register,
  placeholder = '(00) 00000-0000',
  size = 'full',
  ...rest
}: PhoneMaskInputProps<T>) {
  const registerWithMask = useHookFormMask(register)

  return (
    <Input
      placeholder={placeholder}
      size={size}
      icon={<Phone size={22} strokeWidth={1.8} />}
      {...registerWithMask(name, '(99) 99999-9999', {
        placeholder: '(00) 00000-0000',
        // clearIncomplete: true
      })}
      {...rest}
    />
  )
}
