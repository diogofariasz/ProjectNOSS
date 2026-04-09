import z from 'zod'

export const recoverSchema = z.object({
  email: z.email('Email inválido.'),
  password: z
    .object({
      value: z.string().min(8, 'A senha deve ter pelo menos 8 caracteres.'),
      confirmValue: z.string().min(8, 'Confirme sua senha.'),
    })
    .refine((data) => data.value === data.confirmValue, {
      message: 'As senhas não são iguais.',
      path: ['confirmValue'],
    }),
  // CODE
  code: z
    .string({
      error: 'O código é obrigatório.',
    })
    .min(6, 'O código deve ter 6 dígitos.')
    .max(6, 'O código deve ter 6 dígitos.'),
})

export type RecoverSchema = z.infer<typeof recoverSchema>
