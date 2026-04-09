import z from 'zod'
import { dateSchema } from './date-schema'

export const editBeltSchema = z.object({
  id: z.number(),
  date: dateSchema,

  degrees: z
    .array(
      z.object({
        id: z.number().optional(),
        date: dateSchema,
      }),
    )
    .optional(),
})

export type EditBeltSchemaType = z.infer<typeof editBeltSchema>
