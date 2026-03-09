import { useEffect, useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { useNavigate } from "react-router-dom";
import "./css/PaymentResult.css";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_KEY);

function PaymentResult() {
    const navigate = useNavigate();
    const [status, setStatus] = useState("loading");
    const [message, setMessage] = useState("");

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const clientSecret = params.get("payment_intent_client_secret");

        if (!clientSecret) {
            navigate("/", { replace: true });
            return;
        }

        stripePromise.then((stripe) => {
            stripe
                .retrievePaymentIntent(clientSecret)
                .then(({ paymentIntent }) => {
                    if (!paymentIntent) {
                        setStatus("error");
                        setMessage("No se pudo verificar el pago.");
                        return;
                    }

                    switch (paymentIntent.status) {
                        case "succeeded":
                            setStatus("success");
                            setMessage("Pago realizado con éxito");
                            break;
                        case "processing":
                            setStatus("processing");
                            setMessage("Tu pago está siendo procesado");
                            break;
                        default:
                            setStatus("error");
                            setMessage("El pago no se pudo completar");
                    }

                    // Limpia la URL
                    window.history.replaceState(
                        {},
                        document.title,
                        "/payment-result"
                    );
                });
        });
    }, []);

    return (
        <div className="payment-result-container">
            <div className="payment-result-card">
                {status === "loading" && (
                    <>
                        <div className="payment-result-icon processing">⏳</div>
                        <h2 className="payment-result-title">
                            Verificando pago…
                        </h2>
                    </>
                )}

                {status === "success" && (
                    <>
                        <div className="payment-result-icon success">✅</div>
                        <h2 className="payment-result-title">{message}</h2>
                        <p className="payment-result-text">
                            Tu pago se ha completado exitosamente. Accede a tu
                            dashboard para ver tus clases.
                        </p>
                        <div className="payment-result-actions">
                            <button
                                className="payment-result-button primary"
                                onClick={() =>
                                    navigate("/dashboard", { replace: true })
                                }
                            >
                                Ir al dashboard
                            </button>
                        </div>
                    </>
                )}

                {status === "processing" && (
                    <>
                        <div className="payment-result-icon processing">⏳</div>
                        <h2 className="payment-result-title">{message}</h2>
                        <p className="payment-result-text">
                            Tu pago está siendo procesado. Te notificaremos
                            cuando esté completado.
                        </p>
                    </>
                )}

                {status === "error" && (
                    <>
                        <div className="payment-result-icon error">❌</div>
                        <h2 className="payment-result-title">{message}</h2>
                        <p className="payment-result-text">
                            Hubo un problema con tu pago. Intenta de nuevo o
                            contacta con soporte.
                        </p>
                        <div className="payment-result-actions">
                            <button
                                className="payment-result-button primary"
                                onClick={() => navigate("/checkout")}
                            >
                                Volver al pago
                            </button>
                            <button
                                className="payment-result-button secondary"
                                onClick={() => navigate("/")}
                            >
                                Ir al inicio
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default PaymentResult;
