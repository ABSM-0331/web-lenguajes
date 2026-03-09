import { useState, useRef } from "react";
import "./css/InicioSesion.css";
import ojo from "../assets/ojo.svg";
import ojoCerrado from "../assets/ojo_cerrado.svg";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Registro() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const passwordRef = useRef(null);
    const confirmRef = useRef(null);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const telefono = form.phone.value.trim();
        const password = form.password.value;
        const confirm = form.confirm.value;

        if (!name || !email || !telefono || !password || !confirm) {
            setError("Por favor completa todos los campos.");
            return;
        }
        if (password !== confirm) {
            setError("Las contraseñas no coinciden.");
            confirmRef.current?.focus();
            return;
        }

        setError("");
        const datos = {
            nombre: name,
            correo: email,
            contraseña: password,
            telefono: telefono,
            rol: "alumno",
        };

        try {
            setLoading(true);
            const response = await fetch(
                "http://localhost:3000/api/auth/registro",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    credentials: "include",
                    body: JSON.stringify(datos),
                },
            );
            const data = await response.json();
            if (!response.ok) {
                setError(data.error || "Error en el registro.");
                return;
            }
            toast.success("Registro exitoso. ¡Bienvenido!");
            navigate(-1);
            setError("");
            setLoading(false);
        } catch (error) {
            setError("Error de conexión. Inténtalo de nuevo más tarde.");
        } finally {
            setLoading(false);
        }

        form.reset();
    };

    return (
        <section className="seccion-inicio-sesion signup">
            <form className="form-login" onSubmit={handleSubmit}>
                <div className="form-header">
                    <h2>Crea tu cuenta</h2>
                    <p className="subtitle">Únete y comienza a aprender hoy</p>
                </div>

                {error && <div className="form-error">{error}</div>}

                <div className="form-grid">
                    <div className="form-field full">
                        <label htmlFor="name">Nombre completo</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            placeholder="Tu nombre"
                            required
                        />
                    </div>

                    <div className="form-field">
                        <label htmlFor="email">Correo electrónico</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="tu@correo.com"
                            required
                        />
                    </div>

                    <div className="form-field">
                        <label htmlFor="phone">Teléfono</label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            placeholder="+34 600 000 000"
                        />
                    </div>
                </div>

                {/* Agrupar contraseñas en una grid de dos columnas para signup */}
                <div className="form-grid two-cols">
                    <div className="form-field">
                        <label htmlFor="password">Contraseña</label>
                        <div className="password-row">
                            <input
                                ref={passwordRef}
                                type={showPassword ? "text" : "password"}
                                id="password"
                                name="password"
                                placeholder="Mínimo 8 caracteres"
                                minLength={8}
                                required
                            />
                            <button
                                type="button"
                                className="show-pass"
                                onClick={() => {
                                    setShowPassword((s) => !s);
                                    setTimeout(
                                        () => passwordRef.current?.focus(),
                                        0,
                                    );
                                }}
                            >
                                {showPassword ? (
                                    <img src={ojo} />
                                ) : (
                                    <img src={ojoCerrado} />
                                )}
                            </button>
                        </div>
                    </div>

                    <div className="form-field">
                        <label htmlFor="confirm">Confirmar contraseña</label>
                        <div className="password-row">
                            <input
                                ref={confirmRef}
                                type={showConfirm ? "text" : "password"}
                                id="confirm"
                                name="confirm"
                                placeholder="Confirmar contraseña"
                                minLength={8}
                                required
                            />
                            <button
                                type="button"
                                className="show-pass"
                                onClick={() => {
                                    setShowConfirm((s) => !s);
                                    setTimeout(
                                        () => confirmRef.current?.focus(),
                                        0,
                                    );
                                }}
                            >
                                {showConfirm ? (
                                    <img src={ojo} />
                                ) : (
                                    <img src={ojoCerrado} />
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                <button type="submit" className="primary" disabled={loading}>
                    {loading ? "Registrando..." : "Crear cuenta"}
                </button>

                <p className="register">
                    ¿Ya tienes cuenta?{" "}
                    <Link to="/iniciar-sesion" replace>
                        Inicia sesión
                    </Link>
                </p>
            </form>
        </section>
    );
}
