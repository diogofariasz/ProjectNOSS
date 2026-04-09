import z from "zod"

export const loginSchema = z.object({
  email: z.email('Email inválido.'),
  password: z.string().min(8, 'No mínimo 8 caracteres.').max(32),
})

export type LoginSchema = z.infer<typeof loginSchema>