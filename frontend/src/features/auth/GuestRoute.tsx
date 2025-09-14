import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '../../app/hooks';

export default function GuestRoute() {
    const token = useAppSelector((s) => s.auth.token);
    if (token) return <Navigate to="/tasks" replace />;
    return <Outlet />;
}
