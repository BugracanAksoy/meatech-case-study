import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

type AuthState = {
    token: string | null;
    username?: string | null;
};

const initialState: AuthState = {
    token: localStorage.getItem('token'),
    username: localStorage.getItem('username'),
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginSuccess(state, action: PayloadAction<{ token: string; username?: string }>) {
            state.token = action.payload.token;
            state.username = action.payload.username ?? null;
            localStorage.setItem('token', action.payload.token);
            if (state.username) localStorage.setItem('username', state.username);
        },
        logout(state) {
            state.token = null;
            state.username = null;
            localStorage.removeItem('token');
            localStorage.removeItem('username');
        },
    },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
