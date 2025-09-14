import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { taskUpdateSchema } from '../task.schemas';
import type { Task, TaskUpdateInput } from '../task.schemas';
import { updateTask, deleteTask } from '../task.api';

export default function TaskRow({
                                    task,
                                    onUpdated,
                                    onDeleted,
                                }: {
    task: Task;
    onUpdated: (t: Task) => void;
    onDeleted: (id: string) => void;
}) {
    const [editing, setEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [rowError, setRowError] = useState<string | null>(null);

    const { register, handleSubmit, reset, formState: { errors } } =
        useForm<TaskUpdateInput>({
            resolver: zodResolver(taskUpdateSchema),
            defaultValues: {
                title: task.title,
                description: task.description ?? '',
                status: task.status,
            },
        });

    useEffect(() => {
        reset({
            title: task.title,
            description: task.description ?? '',
            status: task.status,
        });
    }, [task, reset]);

    const onSave = async (values: TaskUpdateInput) => {
        setRowError(null);
        setSaving(true);
        try {
            // If description is empty string, don't send it (avoid accidental overwrite)
            const payload: TaskUpdateInput = {
                ...values,
                description:
                    values.description === '' || values.description === undefined
                        ? undefined
                        : values.description,
            };
            const updated = await updateTask(task.id, payload);
            onUpdated(updated);
            setEditing(false);
        } catch (err: any) {
            const msg = err?.response?.data?.error?.message || 'Failed to update task';
            setRowError(msg);
        } finally {
            setSaving(false);
        }
    };

    const onDeleteClick = async () => {
        if (!confirm('Delete this task?')) return;
        try {
            await deleteTask(task.id);
            onDeleted(task.id);
        } catch (err: any) {
            const msg = err?.response?.data?.error?.message || 'Failed to delete task';
            setRowError(msg);
        }
    };

    const badgeClass =
        task.status === 'COMPLETED'
            ? 'inline-flex items-center rounded-full bg-emerald-100 text-emerald-700 px-2 py-0.5 text-xs font-medium'
            : 'inline-flex items-center rounded-full bg-yellow-100 text-yellow-800 px-2 py-0.5 text-xs font-medium';

    return (
        <li className="rounded-xl border bg-white p-4 shadow-sm">
            {!editing ? (
                <>
                    <div className="flex items-start justify-between gap-3">
                        <div>
                            <div className="font-medium">{task.title}</div>
                            {task.description && <div className="text-sm text-gray-600">{task.description}</div>}
                            <div className="mt-1 text-xs text-gray-500">
                                Status: <span className={badgeClass}>{task.status}</span>
                            </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                            <button className="rounded-lg border px-3 py-1 text-sm" onClick={() => setEditing(true)}>
                                Edit
                            </button>
                            <button className="rounded-lg bg-red-600 px-3 py-1 text-sm text-white" onClick={onDeleteClick}>
                                Delete
                            </button>
                        </div>
                    </div>
                    {rowError && (
                        <div className="mt-3 rounded-lg border border-red-300 bg-red-50 p-2 text-sm text-red-700">
                            {rowError}
                        </div>
                    )}
                </>
            ) : (
                <form onSubmit={handleSubmit(onSave)} className="grid gap-3 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                        <label className="block text-sm font-medium">Title</label>
                        <input {...register('title')} className="mt-1 w-full rounded-lg border px-3 py-2" />
                        {errors.title && <p className="mt-1 text-sm text-red-600">{String(errors.title.message)}</p>}
                    </div>
                    <div className="sm:col-span-2">
                        <label className="block text-sm font-medium">Description</label>
                        <textarea {...register('description')} className="mt-1 w-full rounded-lg border px-3 py-2" rows={3} />
                        {errors.description && (
                            <p className="mt-1 text-sm text-red-600">{String(errors.description.message)}</p>
                        )}
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Status</label>
                        <select {...register('status')} className="mt-1 w-full rounded-lg border px-3 py-2">
                            <option value="PENDING">PENDING</option>
                            <option value="COMPLETED">COMPLETED</option>
                        </select>
                    </div>

                    <div className="flex items-end gap-2">
                        <button disabled={saving} className="rounded-lg bg-emerald-600 px-4 py-2 text-white disabled:opacity-60">
                            {saving ? 'Saving…' : 'Save'}
                        </button>
                        <button
                            type="button"
                            className="rounded-lg border px-4 py-2"
                            onClick={() => {
                                setEditing(false);
                                reset({
                                    title: task.title,
                                    description: task.description ?? '',
                                    status: task.status,
                                });
                            }}
                        >
                            Cancel
                        </button>
                    </div>

                    {rowError && (
                        <div className="sm:col-span-2 rounded-lg border border-red-300 bg-red-50 p-2 text-sm text-red-700">
                            {rowError}
                        </div>
                    )}
                </form>
            )}
        </li>
    );
}
