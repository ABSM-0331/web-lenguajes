import { useEffect, useState } from "react";
import {
    Elements,
    useStripe,
    useElements,
    PaymentElement,
    CardElement,
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

const stripeKey = import.meta.env.VITE_STRIPE_KEY;

const stripePromise = loadStripe(stripeKey);

function CheckoutForm() {
    const stripe = useStripe();
    const elements = useElements();
    const [isLoading, setIsloading] = useState(false);
    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!stripe || !elements) return;

        setIsloading(true);

        const { error } = await stripe.confirmPayment({
            elements,
            confirmParams: {
                return_url: "http://localhost:5174/payment-result",
            },
        });
        if (error) {
            setMessage(
                error.message || "Ocurrió un error al procesar el pago.",
            );
        } else {
            setMessage("Pago completado!");
        }
        setIsloading(false);
    };

    return (
        <form onSubmit={handleSubmit} className="checkout-form">
            <PaymentElement />
            {/* <CardElement /> */}

            <button
                type="submit"
                disabled={isLoading || !stripe || !elements}
                className="checkout-submit-btn"
            >
                {isLoading ? "Procesando..." : "Pagar"}
            </button>
            {message && <div className="checkout-message">{message}</div>}
        </form>
    );
}

function FormularioStripe() {
    const [clientSecret, setClientSecret] = useState("");
    useEffect(() => {
        fetch("http://localhost:3000/api/stripe/create-payment-intent", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify({
                amount: 5000,
            }),
        })
            .then((res) => res.json())
            .then((data) => setClientSecret(data.clientSecret))
            .catch((error) =>
                console.error("Error fetching client secret:", error),
            );
    }, []);
    if (!clientSecret) {
        return <div className="checkout-loading">Cargando...</div>;
    }

    return (
        <Elements stripe={stripePromise} options={{ clientSecret }}>
            <CheckoutForm />
        </Elements>
    );
}

export default FormularioStripe;
