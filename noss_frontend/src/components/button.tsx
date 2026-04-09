import React from 'react'
import { tv, type VariantProps } from 'tailwind-variants'

const button = tv({
  base: 'justify-center p-3  cursor-pointer flex active:opacity-80 items-center blur[1.2px] text-center px-[14px] py-[10] border-1 border-neutral-600 text-label-g text-neutral-50 box-border font-lato',
  variants: {
    color: {
      primary: 'bg-custom-gradient',
      secondary: 'text-neutral-300 font-normal',
    },
    corner: {
      primary: 'rounded-[0px_8px_0px_8px]',
      seconday: 'rounded-lg'
    },
    disabled: {
      true: 'opacity-50 cursor-not-allowed pointer-events-none',
      false: 'hover:opacity-80',
    },
    size: {
      full: 'w-full',
    },
  },
  defaultVariants: {
    color: 'primary',
    corner: 'primary',
    disabled: false,
  },
})

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof button> & {
  children?: React.ReactNode
}

export const Button: React.FC<ButtonProps> = ({
  children,
  color,
  corner,
  size,
  disabled,
  className,
  ...rest
}) => {
  return (
    <button 
    className={button({ color, corner, size, disabled, className })} {...rest}>
      {children}
    </button>
  )
}

export default Button