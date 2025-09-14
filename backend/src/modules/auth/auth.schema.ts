import { z } from 'zod';

export const RegisterSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 chars").max(32),
  password: z.string().min(6, "Password must be at least 6 chars").max(128),
});

export const LoginSchema = RegisterSchema;

export type RegisterInput = z.infer<typeof RegisterSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;
