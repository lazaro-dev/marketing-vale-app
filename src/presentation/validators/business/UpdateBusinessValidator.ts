import { z } from 'zod';

export const UpdateBusinessValidator = z.object({
    name: z.string().min(3),
    logo: z.string().optional(),
    email: z.string().email(),
    document: z.object({
        name: z.string(),
        value: z.string(),
    }),
    telephones: z.array(
        z.object({
            number: z.string(),
            isMain: z.boolean().default(false),
        })
    ),
})