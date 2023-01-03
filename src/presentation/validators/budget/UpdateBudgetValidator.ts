import { z } from 'zod';

export const UpdateBudgetValidator = z.object({
    name: z.string().min(3),
    desc: z.string().min(5),
    value: z.number()
})
