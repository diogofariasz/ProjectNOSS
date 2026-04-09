import React, { forwardRef } from 'react'
import { tv, type VariantProps } from 'tailwind-variants'

const input = tv({
  base: 'focus:border-neutral-50 focus:ring-1 focus:ring-neutral-50 focus:placeholder:text-neutral-50 focus:outline-none text-neutral-50 opacity-50 placeholder:text-body-g placeholder:font-lato placeholder:text-neutral-400 border-[0.5px] rounded-[5px] border-neutral-300 h-[56px] p-[16px]',
  variants: {
    hasErrors: {
      true: 'border-red-400 focus:border-red-400 focus:ring-red-400 focus:placeholder:text-red-400',
      false: '',
    },
    hasIcon: {
      true: 'pr-10',
      false: '',
    },
    size: {
      max: 'w-[524px]',
      min: 'w-[457px]',
      full: 'w-full',
    },
  },
})

export type InputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> &
  VariantProps<typeof input> & {
    hasErrors?: boolean
    icon?: React.ReactNode
  }

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ icon, hasErrors, size, className, ...rest }, ref) => {
    return (
      <div className="relative">
        <input
          {...rest}
          ref={ref}
          className={input({
            size,
            hasErrors,
            hasIcon: !!icon,
            className,
          })}
        />

        {icon && (
          <div className="absolute text-neutral-800 top-1/2 right-2 -translate-y-1/2 inline-block">
            {icon}
          </div>
        )}
      </div>
    )
  },
)

Input.displayName = 'Input'

export default Input
