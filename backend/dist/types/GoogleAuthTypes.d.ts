import { z } from 'zod';
export declare const registerGoogleUserSchema: z.ZodObject<{
    email: z.ZodString;
    name: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    name: string;
}, {
    email: string;
    name: string;
}>;
export type RegisterGoogleUserDto = z.infer<typeof registerGoogleUserSchema>;
