import { z } from 'zod';

export const TaskStatusEnum = z.enum(['PENDING', 'COMPLETED']);

export const taskCreateSchema = z.object({
    title: z.string().min(1, 'Title is required').max(200),
    description: z.string().max(1000).optional(),
    status: TaskStatusEnum.default('PENDING'),
});

export const taskUpdateSchema = z.object({
    title: z.string().min(1, 'Title is required').max(200).optional(),
    description: z.string().max(1000).nullable().optional(),
    status: TaskStatusEnum.optional(),
}).refine((d) => Object.keys(d).length > 0, { message: 'Provide at least one field' });

// Existing runtime types
export type Task = {
    id: string;
    title: string;
    description?: string | null;
    status: 'PENDING' | 'COMPLETED';
    createdAt: string;
    updatedAt: string;
};

export type TaskCreateInput = z.input<typeof taskCreateSchema>;
export type TaskUpdateInput = z.input<typeof taskUpdateSchema>;
