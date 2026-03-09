import "./css/Contacto.css";

export default function Contacto() {
    return (
        <div className="contact-page">
            <section className="contact-hero">
                <div className="contact-hero__content">
                    <h1>Hablemos sobre tus metas en idiomas</h1>
                    <p className="contact-subtitle">
                        Escribime y cuéntame cómo puedo ayudarte a alcanzar tus
                        objetivos lingüísticos.
                    </p>
                    <div className="contact-hero__actions">
                        <button className="btn-primary">Enviar mensaje</button>
                    </div>
                    <div className="contact-hero__meta">
                        <span>Respuesta en menos de 24 h</span>
                        <span>Modalidad en línea</span>
                    </div>
                </div>
            </section>

            <section className="contact-section">
                <div className="contact-grid solo">
                    <div className="contact-card contact-card__info">
                        <div className="card-header">
                            <h2>Formas de contacto</h2>
                            <p className="card-sub">
                                Elige el canal que te quede mejor y coordinamos
                                tu primera llamada.
                            </p>
                        </div>

                        <div className="info-list">
                            <article className="info-item">
                                <div className="info-icon">📞</div>
                                <div>
                                    <p className="label">Teléfono directo</p>
                                    <p className="value">+52 55 1234 5678</p>
                                    <p className="hint">
                                        Lláma o envía un WhatsApp rápido.
                                    </p>
                                </div>
                            </article>
                            <article className="info-item">
                                <div className="info-icon">✉️</div>
                                <div>
                                    <p className="label">Correo</p>
                                    <p className="value">
                                        contacto@idiomas.com
                                    </p>
                                    <p className="hint">
                                        Ideal para compartir detalles o adjuntar
                                        documentos.
                                    </p>
                                </div>
                            </article>
                            <article className="info-item">
                                <div className="info-icon">🕒</div>
                                <div>
                                    <p className="label">
                                        Horarios de atención
                                    </p>
                                    <p className="value">
                                        Lunes a viernes · 9:00 - 18:00
                                    </p>
                                    <p className="hint">
                                        Fuera de horario, deja tu mensaje y
                                        respondo en menos de 24h.
                                    </p>
                                </div>
                            </article>
                        </div>

                        <div className="contact-actions">
                            <button className="btn-primary">
                                Enviar mensaje
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
