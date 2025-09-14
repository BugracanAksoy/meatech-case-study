import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import AuthRoute from './features/auth/AuthRoute';
import Login from './features/auth/Login';
import Register from './features/auth/Register';
import TasksPage from './features/tasks/TasksPage';
import GuestRoute from './features/auth/GuestRoute';
import AuthButtons from './features/auth/AuthButtons';
import {useAppSelector} from "./app/hooks.ts";

export default function App() {
    const { token, username } = useAppSelector((s) => s.auth);

    return (
        <BrowserRouter>
            <header className="bg-white border-b">
                <div className="container py-3 flex items-center justify-between">
                    <Link to="/" className="font-semibold">Task Manager</Link>
                    <span className="text-sm text-gray-700">Hi{username ? `, ${username}` : ''}!</span>
                    <div className="flex items-center gap-3">
                        {token && (
                        <Link to="/tasks" className="text-sm hover:underline">Tasks</Link>
                            )}
                        <AuthButtons />
                    </div>
                </div>
            </header>

            <Routes>
                <Route path="/" element={<div className="container py-10">Welcome 👋</div>} />

                {/* Guests only */}
                <Route element={<GuestRoute />}>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                </Route>

                {/* Authenticated only */}
                <Route element={<AuthRoute />}>
                    <Route path="/tasks" element={<TasksPage />} />
                </Route>

                <Route path="*" element={<div className="container py-10">Not found</div>} />
            </Routes>
        </BrowserRouter>
    );
}
