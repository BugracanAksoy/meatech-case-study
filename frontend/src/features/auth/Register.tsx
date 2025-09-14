import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { credentialsSchema, type Credentials } from './auth.schemas';
import { registerUser, loginUser } from './auth.api';
import { useAppDispatch } from '../../app/hooks';
import { loginSuccess } from './authSlice';
import { useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';

export default function Register() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const [serverError, setServerError] = useState<string | null>(null);

    const { register, handleSubmit, formState: { errors, isSubmitting } } =
        useForm<Credentials>({ resolver: zodResolver(credentialsSchema) });

    const onSubmit = async (values: Credentials) => {
        setServerError(null);
        try {
            await registerUser(values);               // create the user
            const { token } = await loginUser(values); // then log them in
            dispatch(loginSuccess({ token, username: values.username }));
            navigate('/tasks', { replace: true });
        } catch (err: any) {
            const msg = err?.response?.data?.error?.message || 'Registration failed';
            setServerError(msg);
        }
    };

    return (
        <div className="container py-10">
            <h1 className="text-2xl font-bold">Register</h1>
            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 max-w-sm space-y-4">
                <div>
                    <label className="block text-sm font-medium">Username</label>
                    <input
                        {...register('username')}
                        className="mt-1 w-full rounded-lg border px-3 py-2"
                        placeholder="yourname"
                        autoComplete="username"
                    />
                    {errors.username && <p className="mt-1 text-sm text-red-600">{errors.username.message}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium">Password</label>
                    <input
                        type="password"
                        {...register('password')}
                        className="mt-1 w-full rounded-lg border px-3 py-2"
                        placeholder="••••••••"
                        autoComplete="new-password"
                    />
                    {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
                </div>

                {serverError && <div className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700">{serverError}</div>}

                <button
                    disabled={isSubmitting}
                    className="rounded-lg bg-emerald-600 px-4 py-2 text-white disabled:opacity-60"
                >
                    {isSubmitting ? 'Creating…' : 'Create account'}
                </button>

                <p className="text-sm text-gray-600">
                    Already have an account? <Link to="/login" className="text-blue-600 underline">Login</Link>
                </p>
            </form>
        </div>
    );
}
