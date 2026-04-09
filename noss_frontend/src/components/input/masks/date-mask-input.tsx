import { Calendar } from 'lucide-react'
import React from 'react'
import type { FieldValues, Path, UseFormRegister } from 'react-hook-form'
import { useHookFormMask } from 'use-mask-input'
import Input from '../input'

interface DateMaskInputProps<T extends FieldValues>
  extends Omit<React.ComponentProps<typeof Input>, 'icon'> {
  name: Path<T>
  register: UseFormRegister<T>
}

export function DateMaskInput<T extends FieldValues>({
  name,
  register,
  placeholder = 'dd/mm/aaaa',
  size = 'full',
  ...rest
}: DateMaskInputProps<T>) {
  const registerWithMask = useHookFormMask(register)

  return (
    <Input
      placeholder={placeholder}
      size={size}
      icon={<Calendar size={22} strokeWidth={1.8} />}
      {...registerWithMask(name, 'datetime', {
        inputFormat: 'dd/mm/yyyy',
        placeholder: 'dd/mm/aaaa',
      })}
      {...rest}
    />
  )
}
