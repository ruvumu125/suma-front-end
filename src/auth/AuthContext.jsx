// src/auth/AuthProvider.jsx
import { createContext, useContext, useEffect, useState } from "react";
import { authService } from "../api/auth.service";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true); // 🔹 loading global
    const [error, setError] = useState(null);

    const fetchUser = async () => {
        try {
            const res = await authService.me();
            setUser(res.data || null);
        } catch {
            setUser(null);
        }
    };

    const login = async (email, password) => {
        setError(null);
        try {
            await authService.csrf();
            await authService.login(email, password);
            const res = await authService.me();
            setUser(res.data);
            return res.data;
        } catch (err) {
            setError(err.response?.data?.message || "Login failed");
            throw err;
        }
    };

    const logout = async () => {
        try {
            await authService.logout();
        } catch (e) {
            console.error("Logout error", e);
        } finally {
            setUser(null);
        }
    };

    // 🔄 Fetch user au premier chargement
    useEffect(() => {
        const init = async () => {
            await fetchUser();
            setLoading(false);
        };
        init();
    }, []);

    return (
        <AuthContext.Provider value={{ user, login, logout, fetchUser, loading, error }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
