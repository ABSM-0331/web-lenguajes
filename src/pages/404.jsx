import { Link } from "react-router-dom";
import "./css/404.css";

export default function NotFound() {
    return (
        <main className="error-404">
            <div className="error-container">
                <div className="error-content">
                    <div className="error-number">
                        <span>4</span>
                        <div className="error-icon">❌</div>
                        <span>4</span>
                    </div>

                    <h1 className="error-title">Página No Encontrada</h1>

                    <p className="error-description">
                        Lo sentimos, la página que buscas no existe o ha sido
                        removida. Pero no te preocupes, ¡aún puedes seguir
                        aprendiendo!
                    </p>

                    <div className="error-suggestions">
                        <p className="suggestion-title">Quizás quisiste:</p>
                        <ul>
                            <li>
                                <Link to="/" replace>
                                    🏠 Volver al inicio
                                </Link>
                            </li>
                            <li>
                                <Link to="/clases" replace>
                                    📚 Ver nuestras clases
                                </Link>
                            </li>
                            <li>
                                <Link to="/contacto" replace>
                                    💬 Contactarnos
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="error-illustration">
                    <svg
                        viewBox="0 0 200 200"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <rect
                            x="20"
                            y="20"
                            width="160"
                            height="160"
                            rx="15"
                            fill="#f0f5f9"
                            stroke="#13a4ec"
                            strokeWidth="2"
                        />
                        <circle cx="70" cy="70" r="15" fill="#13a4ec" />
                        <circle cx="130" cy="70" r="15" fill="#13a4ec" />
                        <path
                            d="M 70 110 Q 100 130 130 110"
                            stroke="#2d4a5c"
                            strokeWidth="3"
                            fill="none"
                            strokeLinecap="round"
                        />
                        <rect
                            x="40"
                            y="140"
                            width="120"
                            height="8"
                            rx="4"
                            fill="#13a4ec"
                            opacity="0.3"
                        />
                    </svg>
                </div>
            </div>
        </main>
    );
}
