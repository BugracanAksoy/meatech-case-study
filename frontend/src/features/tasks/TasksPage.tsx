import { useEffect, useState } from 'react';
import type { Task } from './task.schemas';
import { listTasks } from './task.api';
import TaskRow from './components/TaskRow';
import TaskCreateForm from './components/TaskCreateForm';
import StatusFilter from './components/StatusFilter';

export default function TasksPage() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);
    const [listError, setListError] = useState<string | null>(null);
    const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'COMPLETED'>('ALL');

    useEffect(() => {
        let mounted = true;
        listTasks()
            .then((data) => {
                if (mounted) setTasks(data);
            })
            .catch((err) => {
                const msg = err?.response?.data?.error?.message || 'Failed to load tasks';
                setListError(msg);
            })
            .finally(() => {
                if (mounted) setLoading(false);
            });
        return () => {
            mounted = false;
        };
    }, []);

    const filtered = tasks.filter((t) =>
        filter === 'ALL' ? true : t.status === filter
    );

    return (
        <div className="container py-10">
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold">My Tasks</h1>
                <StatusFilter value={filter} onChange={setFilter} />
            </div>

            {/* Create */}
            <TaskCreateForm onCreated={(created) => setTasks((t) => [created, ...t])} />

            {/* List */}
            <section className="mt-8">
                {listError && (
                    <div className="mb-4 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700">
                        {listError}
                    </div>
                )}

                {loading ? (
                    <p className="text-gray-600">Loading…</p>
                ) : filtered.length === 0 ? (
                    <p className="text-gray-600">No tasks match this filter.</p>
                ) : (
                    <ul className="space-y-3">
                        {filtered.map((t) => (
                            <TaskRow
                                key={t.id}
                                task={t}
                                onUpdated={(updated) =>
                                    setTasks((prev) => prev.map((x) => (x.id === updated.id ? updated : x)))
                                }
                                onDeleted={(id) => setTasks((prev) => prev.filter((x) => x.id !== id))}
                            />
                        ))}
                    </ul>
                )}
            </section>
        </div>
    );
}