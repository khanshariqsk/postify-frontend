import { z } from 'zod'

export const UserSchema = z.object({
    id: z.number(),
    name: z.string(),
    email: z.email(),
    username: z.string(),
    phone: z.string().optional(),
    website: z.string().optional(),
})

export type User = z.infer<typeof UserSchema>

export const CreateUserSchema = UserSchema.omit({ id: true })
export type CreateUserInput = z.infer<typeof CreateUserSchema>