import z from 'zod'

export const dateSchema = z
  .string()
  .regex(/^\d{2}\/\d{2}\/\d{4}$/, 'Data deve estar no formato DD/MM/YYYY.')
  .refine((value) => {
    const [day, month, year] = value.split('/').map(Number)

    const date = new Date(year, month - 1, day)

    return (
      date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day
    )
  }, 'Data inválida.')
  
export const parseBRDate = (value: string) => {
  const [d, m, y] = value.split('/').map(Number)
  return new Date(y, m - 1, d)
}

const isBRDateString = (value: unknown): value is string => {
  return typeof value === 'string' && /^\d{2}\/\d{2}\/\d{4}$/.test(value)
}

export const convertDatesDeep = (obj: any): any => {
  if (Array.isArray(obj)) {
    return obj.map((item) => convertDatesDeep(item))
  }

  if (obj !== null && typeof obj === 'object') {
    return Object.fromEntries(
      Object.entries(obj).map(([key, value]) => [key, convertDatesDeep(value)]),
    )
  }

  if (isBRDateString(obj)) {
    return parseBRDate(obj)
  }

  return obj
}

export function formatDateString(dateString: string) {
  return new Date(dateString).toLocaleDateString('pt-BR', {
    timeZone: 'UTC',
  })
}

export function formatDate(date: Date) {
  return date.toLocaleDateString('pt-BR', {
    timeZone: 'UTC',
  })
}
