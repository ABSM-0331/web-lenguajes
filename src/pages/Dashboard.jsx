import { useState } from "react";
import Modal from "../components/Modal";
import Agenda from "../components/Agenda";
import "./css/Dashboard.css";
import "./css/Clases.css";

export default function Dashboard() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [clasesDisponibles] = useState(5);
    const [clasesAgendadas, setClasesAgendadas] = useState([
        {
            id: 1,
            fecha: "2025-12-15",
            hora: "10:00 AM",
            dia: "Domingo",
        },
        {
            id: 2,
            fecha: "2025-12-20",
            hora: "3:00 PM",
            dia: "Viernes",
        },
        {
            id: 3,
            fecha: "2025-12-22",
            hora: "11:00 AM",
            dia: "Domingo",
        },
        {
            id: 4,
            fecha: "2025-12-25",
            hora: "2:00 PM",
            dia: "Miércoles",
        },
    ]);
    const clasePaso = (fecha) => {
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);
        const fechaClase = new Date(fecha);
        return fechaClase < hoy;
    };

    const handleConfirm = (reserva) => {
        alert(`Clase agendada para el ${reserva.fecha} a las ${reserva.hora}`);
        setIsModalOpen(false);
    };
    const handleCancelar = (id) => {
        if (
            window.confirm("¿Estás seguro de que deseas cancelar esta clase?")
        ) {
            setClasesAgendadas(
                clasesAgendadas.filter((clase) => clase.id !== id),
            );
        }
    };
    const [comprasHistorial] = useState([
        { id: 1, fecha: "2025-11-28", cantidad: 3, costo: 750 },
        { id: 2, fecha: "2025-12-05", cantidad: 2, costo: 500 },
        { id: 3, fecha: "2025-12-12", cantidad: 4, costo: 1000 },
    ]);

    const formatoMoneda = (valor) =>
        new Intl.NumberFormat("es-MX", {
            style: "currency",
            currency: "MXN",
            minimumFractionDigits: 2,
        }).format(valor);

    return (
        <>
            <section className="seccion-dashboard">
                <div className="dashboard-header">
                    <div className="titulos">
                        <h1>Mi Dashboard</h1>
                        <p>Gestiona tus clases y reservaciones</p>
                    </div>
                </div>

                {/* <!-- Overview --> */}
                <div className="cards">
                    <div className="card">
                        <small>Clases disponibles</small>
                        <h3>5</h3>
                    </div>
                    <div className="card">
                        <small>Próxima clase</small>
                        <h3>Hoy 18:00</h3>
                    </div>
                    <div className="card">
                        <small>Última compra</small>
                        <h3>03/01/2026</h3>
                    </div>
                </div>

                {/* <!-- Agenda --> */}
                <section>
                    <h2>Clases agendadas</h2>
                    <button
                        className="btn agendar"
                        onClick={() => setIsModalOpen(true)}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            height="24px"
                            viewBox="0 -960 960 960"
                            width="24px"
                            fill="currentColor"
                        >
                            <path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z" />
                        </svg>
                        Agendar clase
                    </button>

                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>DÍA</th>
                                    <th>FECHA</th>
                                    <th>HORA</th>
                                    <th>ESTADO</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* <!-- Clase pendiente --> */}
                                <tr>
                                    <td>Domingo</td>
                                    <td>14 ene 2026</td>
                                    <td>10:00 AM</td>
                                    <td>
                                        <span className="status pending">
                                            Pendiente
                                        </span>
                                    </td>
                                    <td>
                                        <button className="btn cancel">
                                            Cancelar
                                        </button>
                                    </td>
                                </tr>

                                {/* <!-- Clase completada --> */}
                                <tr className="row-completed">
                                    <td>Lunes</td>
                                    <td>30 dic 2025</td>
                                    <td>17:00 PM</td>
                                    <td>
                                        <span className="status completed">
                                            Completada
                                        </span>
                                    </td>
                                    <td></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* <!-- Purchase history --> */}
                <section>
                    <div className="purchases-header">
                        <h2>Historial de compras</h2>
                        <select>
                            <option>Este mes</option>
                            <option>Mes anterior</option>
                            <option>Últimos 3 meses</option>
                            <option>Todas</option>
                        </select>
                    </div>

                    <table>
                        <thead>
                            <tr>
                                <th>Fecha</th>
                                <th>Clases compradas</th>
                                <th>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>03/01/2026</td>
                                <td>3</td>
                                <td>$450 MXN</td>
                            </tr>
                            <tr>
                                <td>15/12/2025</td>
                                <td>2</td>
                                <td>$300 MXN</td>
                            </tr>
                        </tbody>
                    </table>
                </section>
            </section>

            <Modal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                }}
                title="Agenda tu clase"
            >
                <Agenda onConfirm={handleConfirm} />
            </Modal>
        </>
    );
}
