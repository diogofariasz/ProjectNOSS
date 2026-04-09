import { Eye, EyeOff } from 'lucide-react'
import React from 'react'
import { Input } from './input'

type PasswordInputProps = React.ComponentProps<typeof Input>

export const PasswordInput: React.FC<PasswordInputProps> = ({
  size,
  className,
  ...rest
}) => {
  const [showPassword, setShowPassword] = React.useState(false)

  const toggleVisibility = () => setShowPassword((prev) => !prev)

  return (
    <Input
      {...rest}
      size={size}
      type={showPassword ? 'text' : 'password'}
      className={className}
      icon={
        <button
          type="button"
          onClick={toggleVisibility}
          className="hover:text-neutral-700 cursor-pointer mt-0 flex items-center justify-center"
        >
          {showPassword ? (
            <EyeOff size={25} strokeWidth={1.8} />
          ) : (
            <Eye size={25} strokeWidth={1.8} />
          )}
        </button>
      }
    />
  )
}

export default PasswordInput
