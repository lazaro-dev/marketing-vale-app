import { z } from 'zod';

export const SolicitResetPasswordValidator = z.object({
    email: z.string().email(),
});