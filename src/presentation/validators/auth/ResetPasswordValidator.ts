import { z } from 'zod';

export const ResetPasswordValidator = z.object({
    email: z.string().email(),
    password: z.string(),
    token: z.string(),
});