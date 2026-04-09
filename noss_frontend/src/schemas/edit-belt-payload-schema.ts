import z from "zod"
import { type BeltColor } from '@/components/belt'
const belt = z.object({
  date: z.coerce.date(),

  degrees: z
    .array(
      z.object({
        id: z.number().optional(),
        date: z.coerce.date(),
      }),
    )
    .optional(),
})

export const editBeltPayloadSchema = z.object({
  id: z.number(),
  color: z.string<BeltColor>(),
  before: belt,
  after: belt,
})

export type EditBeltPayloadSchemaType = z.infer<typeof editBeltPayloadSchema>