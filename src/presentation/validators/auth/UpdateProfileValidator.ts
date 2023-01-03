import { z } from 'zod';

const literalSchema = z.union([z.string(), z.number(), z.boolean(), z.null()]);
type Literal = z.infer<typeof literalSchema>;
type Json = Literal | { [key: string]: Json } | Json[];
const jsonSchema: z.ZodType<Json> = z.lazy(() =>
  z.union([literalSchema, z.array(jsonSchema), z.record(jsonSchema)])
);

export const UpdateProfileValidator = z.object({
    email: z.string().email(),
    // password: z.string(),
    firstName: z.string(),
    lastName: z.string(),
    username: z.string(),
    // paymentGatewayData: z.object({
    //     authData: jsonSchema.default({}).optional(),
    //     paymentGatewayId: z.string(),
    // }),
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
