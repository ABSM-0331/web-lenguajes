import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./css/DashboardLayout.css";

export default function DashboardLayout() {
    const { user } = useAuth();

    const nombrePerfil =
        user?.nombre || user?.name || user?.correo || user?.email || "Usuario";

    const iniciales = nombrePerfil
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((parte) => parte[0]?.toUpperCase())
        .join("");

    return (
        <div className="dashboard-layout">
            <aside className="dashboard-sidebar">
                <div className="sidebar-shell">
                    <header
                        className="sidebar-profile"
                        role="group"
                        aria-label="Perfil usuario"
                    >
                        <div className="profile-avatar">{iniciales || "U"}</div>
                        <div className="profile-info">
                            <p className="profile-label">Mi cuenta</p>
                            <h3>{nombrePerfil}</h3>
                        </div>
                    </header>

                    <nav
                        className="sidebar-nav"
                        aria-label="Navegacion del dashboard"
                    >
                        <NavLink
                            to="/dashboard"
                            end
                            className={({ isActive }) =>
                                `sidebar-link ${isActive ? "active" : ""}`
                            }
                        >
                            <span
                                className="sidebar-link-dot"
                                aria-hidden="true"
                            />
                            Dashboard
                        </NavLink>
                        <button
                            type="button"
                            className="sidebar-link sidebar-link-disabled"
                            title="Vista de perfil proximamente"
                        >
                            <span
                                className="sidebar-link-dot"
                                aria-hidden="true"
                            />
                            Perfil
                        </button>
                    </nav>

                    <div className="sidebar-note">
                        <small>Panel de usuario</small>
                    </div>
                </div>
            </aside>

            <main className="dashboard-main-content">
                <Outlet />
            </main>
        </div>
    );
}
