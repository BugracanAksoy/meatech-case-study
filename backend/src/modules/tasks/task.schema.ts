import { z } from 'zod';

export const TaskStatusEnum = z.enum(['PENDING', 'COMPLETED']);

export const TaskCreateSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  description: z.string().max(1000).optional(),
  status: TaskStatusEnum.default('PENDING')
});

export const TaskUpdateSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().max(1000).nullable().optional(),
  status: TaskStatusEnum.optional()
}).refine((data) => Object.keys(data).length > 0, {
  message: 'At least one field must be provided to update'
});

export const TaskIdParamSchema = z.object({
  id: z.string().cuid('Invalid task id')
});

export type TaskCreateInput = z.infer<typeof TaskCreateSchema>;
export type TaskUpdateInput = z.infer<typeof TaskUpdateSchema>;
