import { dateSchema } from '@/schemas/date-schema'
import z from 'zod'

export const registerSchema = z.object({
  // LOGIN
  email: z.email('Digite um e-mail válido.'),
  password: z
    .object({
      value: z.string().min(8, 'A senha deve ter pelo menos 8 caracteres.'),
      confirmValue: z.string().min(8, 'Confirme sua senha.'),
    })
    .refine((data) => data.value === data.confirmValue, {
      message: 'As senhas não são iguais.',
      path: ['confirmValue'],
    }),

  // PERSONAL
  name: z.string().min(1, 'O nome é obrigatório.'),
  contact: z.string().min(1, 'O número de telefone é obrigatório.'),
  birth: dateSchema,

  // PARENTAL
  responsibleName: z.string().optional(),
  responsibleContact: z.string().optional(),

  // MEDICATION
  medicationOrAllergy: z.string(),

  // BELT
  lastBelt: z.string().min(1, 'Selecione sua faixa.'),
  lastBeltDate: dateSchema,
  firstBeltDate: dateSchema.optional(),
  lastBeltDegrees: z.array(
    z.object({
      date: dateSchema,
    }),
  ),

  // CODE
  code: z
    .string({
      error: 'O código é obrigatório.',
    })
    .min(6, 'O código deve ter 6 dígitos.')
    .max(6, 'O código deve ter 6 dígitos.'),
})

export type RegisterSchema = z.infer<typeof registerSchema>
