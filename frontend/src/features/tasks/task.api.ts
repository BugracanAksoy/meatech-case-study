import api from '../../api/axios';
import type { Task, TaskCreateInput, TaskUpdateInput } from './task.schemas';

export async function listTasks(): Promise<Task[]> {
    const res = await api.get('/tasks');
    return res.data;
}

export async function createTask(input: TaskCreateInput): Promise<Task> {
    const res = await api.post('/tasks', input);
    return res.data;
}

export async function updateTask(id: string, input: TaskUpdateInput): Promise<Task> {
    const res = await api.put(`/tasks/${id}`, input);
    return res.data;
}

export async function deleteTask(id: string): Promise<void> {
    await api.delete(`/tasks/${id}`);
}
