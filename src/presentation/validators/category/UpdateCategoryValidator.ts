import { z } from 'zod';

export const UpdateCategoryValidator = z.object({
    name: z.string().min(3),
    desc: z.string().min(5),
})
