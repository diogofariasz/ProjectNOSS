import { BeltColor } from '@prisma/client';
import z from 'zod';

export const editBeltSchema = z.object({
  id:  z.number().int(),
  date: z.coerce.date({ error: 'Data inválida.' }),
  degrees: z
    .array(
      z.object({
        id: z.number().int().optional(),
        date: z.coerce.date({ error: 'Data ínvalida' }),
      })
    )
    .max(4, { error: 'Máximo de 4 divisas por faixa.' })
    .optional(),
});
