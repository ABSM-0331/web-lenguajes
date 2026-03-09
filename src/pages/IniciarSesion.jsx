import { useState, useRef } from "react";
import ojo from "../assets/ojo.svg";
import ojoCerrado from "../assets/ojo_cerrado.svg";
import { Link, useNavigate } from "react-router-dom";
import "./css/InicioSesion.css";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";

export default function InicioSesion() {
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();
    const passwordRef = useRef(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const correo = form.username.value.trim();
        const contraseña = form.password.value;
        try {
            setLoading(true);
            const response = await fetch(
                "http://localhost:3000/api/auth/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        correo: correo,
                        contraseña: contraseña,
                    }),
                    credentials: "include",
                },
            );
            const data = await response.json();
            if (!response.ok) {
                setError(data.error || "Error al iniciar sesión.");
                return;
            }
            login(data.usuario);
            const userRole = String(data?.usuario?.rol || "")
                .trim()
                .toLowerCase();
            const isAdmin =
                userRole === "administrador" || userRole === "admin";

            const redirectByRole = isAdmin
                ? "/dashboard/administrador"
                : "/dashboard";

            navigate(redirectByRole, { replace: true });

            toast.success("Inicio de sesión exitoso. ¡Bienvenido de nuevo!");
            setError("");
        } catch (error) {
            setError("Error de conexión. Inténtalo de nuevo más tarde.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="seccion-inicio-sesion">
            <form onSubmit={handleSubmit} className="form-login">
                <div className="form-header">
                    <h2>Bienvenido de vuelta</h2>
                    <p className="subtitle">
                        Introduce tus datos para continuar
                    </p>
                </div>
                {error && <p className="form-error">{error}</p>}
                <label htmlFor="email">Correo electrónico</label>
                <input
                    type="email"
                    id="email"
                    name="username"
                    placeholder="tu@correo.com"
                    required
                />

                <label htmlFor="password">Contraseña</label>
                <div className="password-row">
                    <input
                        ref={passwordRef}
                        type={showPassword ? "text" : "password"}
                        id="password"
                        name="password"
                        placeholder="••••••••"
                        required
                    />
                    <button
                        type="button"
                        className="show-pass"
                        onClick={() => {
                            setShowPassword((s) => !s);
                            // after toggling, keep focus on the password input
                            if (passwordRef && passwordRef.current) {
                                passwordRef.current.focus();
                            }
                        }}
                        aria-pressed={showPassword}
                        // aria-label={
                        //     showPassword
                        //         ? "Ocultar contraseña"
                        //         : "Mostrar contraseña"
                        // }
                    >
                        {showPassword ? (
                            <img src={ojo} />
                        ) : (
                            <img src={ojoCerrado} />
                        )}
                    </button>
                </div>

                <div className="form-actions">
                    <label className="checkbox">
                        <input type="checkbox" name="remember" /> Recuérdame
                    </label>
                    <a className="forgot" href="/forgot">
                        Olvidé mi contraseña
                    </a>
                </div>

                <button type="submit" className="primary" disabled={loading}>
                    {loading ? "Cargando..." : "Iniciar sesión"}
                </button>

                <p className="register">
                    ¿No tienes cuenta?{" "}
                    <Link to="/registro" replace>
                        Regístrate
                    </Link>
                </p>
            </form>
        </section>
    );
}
