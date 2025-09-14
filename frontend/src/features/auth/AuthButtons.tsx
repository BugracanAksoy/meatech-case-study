import {Link, useNavigate} from 'react-router-dom';
import {useAppDispatch, useAppSelector} from '../../app/hooks';
import {logout} from './authSlice';

export default function AuthButtons() {
    const token = useAppSelector((s) => s.auth.token);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const onLogout = () => {
        dispatch(logout());
        navigate('/login', {replace: true});
    };

    const linkBase = 'text-sm hover:underline';

    return (
        <div className="flex items-center gap-3">

            {!token && (
                <Link
                    to="/login"
                    onClick={token ? (e) => e.preventDefault() : undefined}
                    tabIndex={token ? -1 : 0}
                    className={`${linkBase}`}
                    title={token ? 'Already logged in' : 'Login'}
                >
                    Login
                </Link>
            )}

            {!token && (
                <Link
                    to="/register"
                    onClick={token ? (e) => e.preventDefault() : undefined}
                    tabIndex={token ? -1 : 0}
                    className={`${linkBase}`}
                    title={token ? 'Already logged in' : 'Register'}
                >
                    Register
                </Link>
            )}

            {token && (
                <button
                    onClick={onLogout}
                    className="rounded-lg border px-3 py-1 text-sm hover:bg-gray-50"
                    title="Log out"
                >
                    Logout
                </button>
            )}
        </div>
    );
}
