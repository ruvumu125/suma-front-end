import { useEffect, useState } from "react";
import { useAuth } from "../api/AuthContext.jsx";

const UserInfo = () => {
    const { fetchUser, user } = useAuth(); // récupère user et fetchUser du contexte
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadUser = async () => {
            setLoading(true);
            setError(null);
            try {
                await fetchUser(); // récupère l'utilisateur depuis /api/me
            } catch (err) {
                setError("Impossible de récupérer l'utilisateur");
            } finally {
                setLoading(false);
            }
        };

        loadUser();
    }, [fetchUser]);

    if (loading) return <p>Chargement...</p>;
    if (error) return <p style={{ color: "red" }}>{error}</p>;
    if (!user) return <p>Utilisateur non connecté</p>;

    return (
        <div>
            <h2>Informations utilisateur</h2>
            <p><strong>ID:</strong> {user.id}</p>
            <p><strong>Nom:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
        </div>
    );
};

export default UserInfo;
