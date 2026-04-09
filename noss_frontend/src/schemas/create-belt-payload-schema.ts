import type { BeltColor } from "@/components/belt"
import z from "zod"

export const createBeltPayloadSchema = z.object({
  date: z.coerce.date(),
  color: z.string<BeltColor>(),

  degrees: z.array(
    z.object({
      date: z.coerce.date(),
    }),
  ).optional(),
})

export type CreateBeltPayloadSchemaType = z.infer<typeof createBeltPayloadSchema>