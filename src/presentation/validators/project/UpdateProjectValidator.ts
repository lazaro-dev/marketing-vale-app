import { z } from 'zod';

export const UpdateProjectValidator = z.object({
    name: z.string().min(3),
    status: z.enum(['OPEN', 'CLOSED']),
    desc: z.string().min(5),
    categories: z.array(z.string()).optional()
})
