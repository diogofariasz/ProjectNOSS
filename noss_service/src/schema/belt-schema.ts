import { BeltColor } from '@prisma/client';
import z from 'zod';

export const beltSchema = z.object({
  color: z.enum(BeltColor, { error: 'Cor de faixa inválida.' }),
  date: z.coerce.date({ error: 'Data inválida.' }),
  degrees: z
    .array(
      z.object({
        date: z.coerce.date({ error: 'Data ínvalida' }),
      })
    )
    .max(4, { error: 'Máximo de 4 divisas por faixa.' })
    .optional(),
});
