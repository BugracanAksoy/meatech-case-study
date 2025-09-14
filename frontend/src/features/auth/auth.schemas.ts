import { z } from 'zod';

export const credentialsSchema = z.object({
    username: z.string().min(3, 'Min 3 chars').max(32),
    password: z.string().min(6, 'Min 6 chars').max(128),
});

export type Credentials = z.infer<typeof credentialsSchema>;
