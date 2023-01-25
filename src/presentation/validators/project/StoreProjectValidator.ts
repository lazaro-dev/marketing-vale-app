import { z } from 'zod';

export const StoreProjectValidator = z.object({
    name: z.string().min(3),
    status: z.enum(['OPEN', 'CLOSED']).optional().default('OPEN'),
    desc: z.string().min(5),
    categories: z.array(z.string()).optional()
})
