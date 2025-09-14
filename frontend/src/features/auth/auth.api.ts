import api from '../../api/axios';
import type { Credentials } from './auth.schemas';

export async function registerUser(input: Credentials) {
    const res = await api.post('/auth/register', input);
    return res.data as { id: string; username: string };
}

export async function loginUser(input: Credentials) {
    const res = await api.post('/auth/login', input);
    return res.data as { token: string };
}
