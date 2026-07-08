import { z } from 'zod';

export const registerGoogleUserSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1),
});

export type RegisterGoogleUserDto = z.infer<typeof registerGoogleUserSchema>;
