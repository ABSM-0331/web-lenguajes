import { Link } from "react-router-dom";
import "./css/FinalizarPago.css";
import FormularioStripe from "../components/FormularioStripe";
export default function FinalizarPago() {
    return (
        <>
            <header className="checkout-header">
                <Link to="/clases" className="back-link">
                    ← Volver a clases
                </Link>
            </header>

            {/* <!-- MAIN --> */}
            <main className="checkout-container">
                <h1>Finalizar compra</h1>

                <div className="checkout-grid">
                    {/* <!-- PAYMENT --> */}
                    <section className="payment-section">
                        <FormularioStripe />
                    </section>

                    {/* <!-- SUMMARY --> */}
                    <aside className="summary-section">
                        <h2>Resumen de compra</h2>

                        <div className="summary-row">
                            <span>Clases seleccionadas</span>
                            <span>5</span>
                        </div>

                        <div className="summary-row">
                            <span>Precio por clase</span>
                            <span>$100.00</span>
                        </div>

                        <div className="summary-total">
                            <span>Total</span>
                            <span>$500.00</span>
                        </div>
                    </aside>
                </div>
            </main>
        </>
    );
}
