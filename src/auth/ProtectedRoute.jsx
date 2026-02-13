import { Navigate, Outlet } from "react-router-dom";
import {useAuth} from "./AuthContext.jsx";

export default function ProtectedRoute() {
    const { user, loading } = useAuth();

    // 🔹 Tant que le user n'est pas encore connu, affiche rien (ou skeleton léger)
    if (loading) return null;

    if (!user) return <Navigate to="/" replace />;

    return <Outlet />;
}
