import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { taskCreateSchema } from '../task.schemas';
import type { TaskCreateInput, Task } from '../task.schemas';
import { createTask } from '../task.api';

export default function TaskCreateForm({ onCreated }: { onCreated: (task: Task) => void; }) {
    const [serverError, setServerError] = useState<string | null>(null);

    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
        useForm<TaskCreateInput>({
            resolver: zodResolver(taskCreateSchema),
            defaultValues: { title: '', description: '', status: 'PENDING' },
        });

    const onSubmit = async (values: TaskCreateInput) => {
        setServerError(null);
        try {
            const created = await createTask(values); // types now line up
            onCreated(created);
            reset({ title: '', description: '', status: 'PENDING' });
        } catch (err: any) {
            const msg = err?.response?.data?.error?.message || 'Failed to create task';
            setServerError(msg);
        }
    };

    return (
        <div className="rounded-2xl border bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold">Create a task</h2>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                    <label className="block text-sm font-medium">Title</label>
                    <input {...register('title')} className="mt-1 w-full rounded-lg border px-3 py-2" />
                    {errors.title && <p className="mt-1 text-sm text-red-600">{String(errors.title.message)}</p>}
                </div>

                <div className="sm:col-span-2">
                    <label className="block text-sm font-medium">Description (optional)</label>
                    <textarea {...register('description')} className="mt-1 w-full rounded-lg border px-3 py-2" rows={3} />
                    {errors.description && <p className="mt-1 text-sm text-red-600">{String(errors.description.message)}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium">Status</label>
                    <select {...register('status')} className="mt-1 w-full rounded-lg border px-3 py-2">
                        <option value="PENDING">PENDING</option>
                        <option value="COMPLETED">COMPLETED</option>
                    </select>
                </div>

                <div className="flex items-end">
                    <button disabled={isSubmitting} className="rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-60">
                        {isSubmitting ? 'Creating…' : 'Create task'}
                    </button>
                </div>
            </form>

            {serverError && (
                <div className="mt-3 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700">
                    {serverError}
                </div>
            )}
        </div>
    );
}
