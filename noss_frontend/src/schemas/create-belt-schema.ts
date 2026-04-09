import z from 'zod'
import { dateSchema } from './date-schema'

export const createBeltSchema = z.object({
  color: z.string().min(1, 'Selecione uma cor.'),
  date: dateSchema,

  degrees: z.array(
    z.object({
      date: dateSchema,
    }),
  ).optional(),
})

export type CreateBeltSchemaType = z.infer<typeof createBeltSchema>
