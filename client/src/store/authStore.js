import { create } from 'zustand';
import axios from 'axios';

// Create an axios instance with base URL
const api = axios.create({
    baseURL: 'http://localhost:5000/api',
});

// Add a request interceptor to include the token in headers
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export const useAuthStore = create((set) => ({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: true,
    error: null,

    // Initialize Auth (Check local storage)
    initAuth: async () => {
        set({ isLoading: true });
        const token = localStorage.getItem('token');

        if (token) {
            try {
                const res = await api.get('/auth/me');
                set({
                    user: res.data,
                    token: token,
                    isAuthenticated: true,
                    isLoading: false
                });
            } catch (error) {
                console.error('Auth Init Error:', error);
                localStorage.removeItem('token');
                set({ user: null, token: null, isAuthenticated: false, isLoading: false });
            }
        } else {
            set({ user: null, token: null, isAuthenticated: false, isLoading: false });
        }
    },

    // Login
    login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
            const res = await api.post('/auth/login', { email, password });
            const { token, user } = res.data;

            localStorage.setItem('token', token);
            set({
                user: user,
                token: token,
                isAuthenticated: true,
                isLoading: false,
                error: null
            });
            return true; // Success
        } catch (error) {
            const msg = error.response?.data?.message || 'Login failed';
            set({ error: msg, isLoading: false });
            return false; // Failed
        }
    },

    // Signup
    signup: async (username, email, password) => {
        set({ isLoading: true, error: null });
        try {
            const res = await api.post('/auth/register', { username, email, password });
            const { token, user } = res.data;

            localStorage.setItem('token', token);
            set({
                user: user,
                token: token,
                isAuthenticated: true,
                isLoading: false,
                error: null
            });
            return true;
        } catch (error) {
            const msg = error.response?.data?.message || 'Signup failed';
            set({ error: msg, isLoading: false });
            return false;
        }
    },

    // Logout
    logout: () => {
        localStorage.removeItem('token');
        set({ user: null, token: null, isAuthenticated: false });
    }
}));
