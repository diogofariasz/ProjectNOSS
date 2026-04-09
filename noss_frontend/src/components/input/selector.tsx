import { ChevronDown } from 'lucide-react'
import React, { useState, useRef, useEffect, forwardRef } from 'react'

interface SelectorProps extends React.InputHTMLAttributes<HTMLInputElement> {
  children: React.ReactNode
  placeholder?: string
  hasErrors?: boolean
}

interface OptionProps {
  value: string
  children: React.ReactNode
}

export function Option({ children }: OptionProps) {
  return <>{children}</>
}

const Selector = forwardRef<HTMLInputElement, SelectorProps>(
  ({ children, placeholder, name, defaultValue, hasErrors, onChange, onBlur, ...rest }, ref) => {
    const [selected, setSelected] = useState<string | undefined>(defaultValue?.toString())
    const [open, setOpen] = useState(false)
    const wrapperRef = useRef<HTMLDivElement>(null)

    // fecha o dropdown quando clica fora
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
          setOpen(false)
        }
      }
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const options = React.Children.toArray(children) as React.ReactElement<OptionProps>[]
    const selectedOption = options.find((opt) => opt.props.value === selected)

    const handleSelect = (value: string) => {
      setSelected(value)
      onChange?.({ target: { name, value } } as any)
      setOpen(false)
    }


    const border = hasErrors ? 'border-red-400' : "border-neutral-700"

    return (
      <div ref={wrapperRef} className="relative w-full">
        <input
          type="hidden"
          name={name}
          value={selected ?? ''}
          ref={ref}
          onChange={onChange}
          onBlur={onBlur}
          {...rest}
        />

        <div
          className={`cursor-pointer border ${border} text-neutral-800 rounded-md h-15 px-2 flex gap-2 justify-between items-center transition`}
          onClick={() => setOpen((o) => !o)}
        >
          {selectedOption ? (
            selectedOption.props.children
          ) : (
            <span className="text-neutral-400">{placeholder ?? 'Selecione...'}</span>
          )}

          <ChevronDown className={`transition-transform ${open ? 'rotate-180' : ''}`} />
        </div>

        {open && (
          <div className="absolute mt-1 w-full rounded-md bg-neutral-800 border border-neutral-700 shadow-lg z-10 max-h-60 overflow-y-auto">
            {options.map((opt, i) => (
              <div
                key={i}
                onClick={() => handleSelect(opt.props.value)}
                className="p-2 cursor-pointer hover:bg-neutral-700 transition rounded-md"
              >
                {opt.props.children}
              </div>
            ))}
          </div>
        )}

      </div>
    )
  }
)

export default Selector
