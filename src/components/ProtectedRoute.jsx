import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, allowedRoles }) {
    const { user, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return <div>Cargando...</div>;
    }
    if (!user) {
        return (
            <Navigate
                to="/iniciar-sesion"
                state={{ from: location }}
                replace
            ></Navigate>
        );
    }

    if (
        Array.isArray(allowedRoles) &&
        allowedRoles.length > 0 &&
        !allowedRoles.includes(user?.rol)
    ) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
}
