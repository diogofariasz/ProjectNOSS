import React, { type ReactElement } from 'react'
import type { FieldError } from 'react-hook-form'

type ChildWithError = ReactElement<{ hasErrors?: boolean }>

type InputWrapperProps = {
  label?: string
  error?: FieldError
  children: ChildWithError
}

export default function InputWrapper({ label, error, children }: InputWrapperProps) {
  const childWithProps = React.cloneElement(children, {
    hasErrors: !!error,
  })

  return (
    <label className='w-full'>
      {label && (
        <span className="text-neutral-50 font-lato text-body-g block font-normal">
          {label}
        </span>
      )}

      {childWithProps}

      {error && <p className="text-red-400">{error.message}</p>}
    </label>
  )
}
