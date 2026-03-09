import { useState, useMemo } from "react";
import icono_suma from "../assets/icono_suma.svg";
import icono_resta from "../assets/icono_resta.svg";
import { useNavigate } from "react-router-dom";
import "./css/Clases.css";
export default function Clases() {
    const navigate = useNavigate();
    const [cantidad, setCantidad] = useState(0);
    const [selectedNumber, setSelectedNumber] = useState(null);

    const PRECIO_POR_CLASE = 100;

    const total = useMemo(() => cantidad * PRECIO_POR_CLASE, [cantidad]);

    const formatearMoneda = (valor) =>
        new Intl.NumberFormat("es-MX", {
            style: "currency",
            currency: "MXN",
            minimumFractionDigits: 2,
        }).format(valor);

    const setCantidadSeguro = (nuevoValor) => {
        const valor = Math.max(0, nuevoValor);
        setCantidad(valor);
    };

    const restar = () => {
        if (cantidad > 0) {
            setCantidadSeguro(cantidad - 1);
            setSelectedNumber(null);
        }
    };

    const sumar = () => {
        setCantidadSeguro(cantidad + 1);
        setSelectedNumber(null);
    };

    const seleccionarPredefinido = (valor) => {
        setCantidadSeguro(valor);
        setSelectedNumber(valor);
    };

    return (
        <>
            <section className="seccion-clases">
                <h2>Compra tus clases</h2>
                <div className="grid-compra">
                    <div className="clases">
                        <h4>Seleccione la cantidad de clases a comprar</h4>
                        <span>
                            Cada clase es completamente en vivo y personalizada
                        </span>
                        <div className="cantidad-clases">
                            <button onClick={restar} disabled={cantidad === 0}>
                                <img src={icono_resta} alt="Restar" />
                            </button>
                            <span className="num-clases">{cantidad}</span>
                            <button onClick={sumar}>
                                <img src={icono_suma} alt="Sumar" />
                            </button>
                        </div>
                        <div className="numeros-predefinidos">
                            {[1, 5, 10, 20].map((valor) => (
                                <button
                                    key={valor}
                                    onClick={() =>
                                        seleccionarPredefinido(valor)
                                    }
                                    className={
                                        selectedNumber === valor
                                            ? "selected"
                                            : ""
                                    }
                                    aria-pressed={selectedNumber === valor}
                                >
                                    {valor}
                                </button>
                            ))}
                        </div>
                        <div className="includes">
                            <h4>Tu compra incluye:</h4>
                            <ul>
                                <li>50 minutos por clase</li>
                                <li>Clases 100% personalizadas</li>
                                <li>Soporte y seguimiento continuo</li>
                            </ul>
                        </div>
                    </div>
                    <div className="pago">
                        <div className="ticket">
                            <h3>Resumen de compra</h3>
                            <div className="ticket-detalles">
                                <div className="ticket-item">
                                    <span>Clases seleccionadas:</span>
                                    <span className="ticket-valor">
                                        {cantidad}
                                    </span>
                                </div>
                                <div className="ticket-item">
                                    <span>Precio por clase:</span>
                                    <span className="ticket-valor">
                                        {formatearMoneda(PRECIO_POR_CLASE)}
                                    </span>
                                </div>
                                <div className="ticket-divider"></div>
                                <div className="ticket-item ticket-total">
                                    <span>Total:</span>
                                    <span className="ticket-valor-total">
                                        {formatearMoneda(total)}
                                    </span>
                                </div>
                            </div>
                            <button
                                className="btn-pagar"
                                disabled={cantidad === 0}
                                onClick={() => navigate("/finalizar-pago")}
                            >
                                Proceder al pago
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
