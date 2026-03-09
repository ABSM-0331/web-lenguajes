import { useState } from "react";
import Modal from "../components/Modal";
import Calendario from "../components/Calendario";
import "./css/DashboardAdmin.css";

const formatFechaCorta = (date) =>
    new Intl.DateTimeFormat("es-MX", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    }).format(date);

export default function DashboardAdmin() {
    const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);
    const [isManualClassModalOpen, setIsManualClassModalOpen] = useState(false);
    const [calendarioBloqueo, setCalendarioBloqueo] = useState(null);
    const [motivoBloqueo, setMotivoBloqueo] = useState("Vacaciones");
    const [fechaManual, setFechaManual] = useState(null);
    const [horaManual, setHoraManual] = useState("10:00");
    const [estadoManual, setEstadoManual] = useState("Pendiente");
    const [alumnoSeleccionado, setAlumnoSeleccionado] = useState("Juan Pérez");
    const [alumnoOtro, setAlumnoOtro] = useState("");

    const alumnos = ["Juan Pérez", "Ana López", "Otro"];

    const [clasesAgendadas, setClasesAgendadas] = useState([
        {
            id: 1,
            dia: "Domingo",
            fecha: new Date("2026-01-14"),
            hora: "10:00 AM",
            alumno: "Juan Pérez",
            estado: "Pendiente",
        },
        {
            id: 2,
            dia: "Viernes",
            fecha: new Date("2026-01-10"),
            hora: "17:00",
            alumno: "Ana López",
            estado: "Completada",
        },
    ]);

    const [disponibilidadSemanal, setDisponibilidadSemanal] = useState([
        {
            dia: "Lun",
            nombre: "Lunes",
            activo: true,
            rangos: [{ inicio: "09:00", fin: "13:00" }],
        },
        {
            dia: "Mar",
            nombre: "Martes",
            activo: true,
            rangos: [{ inicio: "10:00", fin: "14:00" }],
        },
        {
            dia: "Mié",
            nombre: "Miércoles",
            activo: true,
            rangos: [{ inicio: "09:00", fin: "13:00" }],
        },
        {
            dia: "Jue",
            nombre: "Jueves",
            activo: true,
            rangos: [{ inicio: "10:00", fin: "12:00" }],
        },
        {
            dia: "Vie",
            nombre: "Viernes",
            activo: true,
            rangos: [{ inicio: "09:00", fin: "13:00" }],
        },
        {
            dia: "Sáb",
            nombre: "Sábado",
            activo: false,
            rangos: [{ inicio: "09:00", fin: "17:00" }],
        },
        {
            dia: "Dom",
            nombre: "Domingo",
            activo: false,
            rangos: [{ inicio: "09:00", fin: "17:00" }],
        },
    ]);

    const [fechasBloqueadas, setFechasBloqueadas] = useState([
        { fecha: new Date("2026-01-20"), motivo: "Vacaciones" },
    ]);

    const toggleDia = (dia) => {
        setDisponibilidadSemanal((prev) =>
            prev.map((d) => (d.dia === dia ? { ...d, activo: !d.activo } : d)),
        );
    };

    const agregarRango = (dia) => {
        setDisponibilidadSemanal((prev) =>
            prev.map((d) =>
                d.dia === dia
                    ? {
                          ...d,
                          rangos: [
                              ...d.rangos,
                              { inicio: "09:00", fin: "17:00" },
                          ],
                      }
                    : d,
            ),
        );
    };

    const actualizarRango = (dia, index, campo, valor) => {
        setDisponibilidadSemanal((prev) =>
            prev.map((d) =>
                d.dia === dia
                    ? {
                          ...d,
                          rangos: d.rangos.map((r, i) =>
                              i === index ? { ...r, [campo]: valor } : r,
                          ),
                      }
                    : d,
            ),
        );
    };

    const eliminarRango = (dia, index) => {
        setDisponibilidadSemanal((prev) =>
            prev.map((d) =>
                d.dia === dia
                    ? { ...d, rangos: d.rangos.filter((_, i) => i !== index) }
                    : d,
            ),
        );
    };

    const duplicarRangos = (dia) => {
        const diaActual = disponibilidadSemanal.find((d) => d.dia === dia);
        if (!diaActual) return;
        setDisponibilidadSemanal((prev) =>
            prev.map((d) =>
                d.dia !== dia ? { ...d, rangos: [...diaActual.rangos] } : d,
            ),
        );
    };

    const agregarBloqueo = (e) => {
        e.preventDefault();
        if (!calendarioBloqueo || !motivoBloqueo) return;
        setFechasBloqueadas((prev) => [
            ...prev,
            { fecha: calendarioBloqueo, motivo: motivoBloqueo },
        ]);
        setIsBlockModalOpen(false);
    };

    const eliminarBloqueo = (fecha, motivo) => {
        setFechasBloqueadas((prev) =>
            prev.filter(
                (f) =>
                    f.fecha.getTime() !== fecha.getTime() ||
                    f.motivo !== motivo,
            ),
        );
    };

    const eliminarClaseAgendada = (id) => {
        setClasesAgendadas((prev) => prev.filter((c) => c.id !== id));
    };

    const formatDia = (date) => {
        if (!date) return "";
        const dia = new Intl.DateTimeFormat("es-MX", {
            weekday: "long",
        }).format(date);
        return dia.charAt(0).toUpperCase() + dia.slice(1);
    };

    const agregarClaseManual = (e) => {
        e.preventDefault();
        if (!fechaManual || !horaManual) return;
        const alumnoFinal =
            alumnoSeleccionado === "Otro" && alumnoOtro
                ? alumnoOtro
                : alumnoSeleccionado;
        setClasesAgendadas((prev) => [
            ...prev,
            {
                id: Date.now(),
                dia: formatDia(fechaManual),
                fecha: fechaManual,
                hora: horaManual,
                alumno: alumnoFinal,
                estado: estadoManual,
            },
        ]);
        setIsManualClassModalOpen(false);
        setHoraManual("10:00");
        setEstadoManual("Pendiente");
        setAlumnoSeleccionado("Juan Pérez");
        setAlumnoOtro("");
        setFechaManual(null);
    };

    return (
        <section className="seccion-dashboard-admin">
            {/* Overview */}
            <div className="cards">
                <div className="card">
                    <small>Clases hoy</small>
                    <h3>3</h3>
                </div>
                <div className="card">
                    <small>Clases esta semana</small>
                    <h3>12</h3>
                </div>
                <div className="card">
                    <small>Alumnos activos</small>
                    <h3>8</h3>
                </div>
                <div className="card">
                    <small>Próxima clase</small>
                    <h3>Hoy 18:00</h3>
                </div>
            </div>

            {/* Clases agendadas */}
            <section>
                <div className="section-header">
                    <h2>Clases agendadas</h2>
                    <div className="section-actions">
                        <button
                            className="btn primary"
                            onClick={() => setIsManualClassModalOpen(true)}
                        >
                            Agendar clase
                        </button>
                        <select>
                            <option>Hoy</option>
                            <option>Mañana</option>
                            <option>Esta semana</option>
                            <option>Todas</option>
                        </select>
                    </div>
                </div>

                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Día</th>
                                <th>Fecha</th>
                                <th>Hora</th>
                                <th>Alumno</th>
                                <th>Estado</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {clasesAgendadas.map((c) => (
                                <tr
                                    key={c.id}
                                    className={
                                        c.estado === "Completada"
                                            ? "row-muted"
                                            : ""
                                    }
                                >
                                    <td>{c.dia}</td>
                                    <td>{formatFechaCorta(c.fecha)}</td>
                                    <td>{c.hora}</td>
                                    <td>{c.alumno}</td>
                                    <td>
                                        <span
                                            className={`status ${
                                                c.estado === "Completada"
                                                    ? "completed"
                                                    : "pending"
                                            }`}
                                        >
                                            {c.estado}
                                        </span>
                                    </td>
                                    <td>
                                        {c.estado !== "Completada" && (
                                            <button
                                                className="btn cancel"
                                                onClick={() =>
                                                    eliminarClaseAgendada(c.id)
                                                }
                                            >
                                                Cancelar
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Horarios disponibles */}
            <section className="disponibilidad-semanal">
                <h2>Disponibilidad Semanal</h2>
                <p className="disponibilidad-subtitle">
                    Activa los días y define los horarios en que puedes dar
                    clases
                </p>

                <div className="disponibilidad-lista">
                    {disponibilidadSemanal.map((diaData) => (
                        <div
                            key={diaData.dia}
                            className="disponibilidad-dia-container"
                        >
                            <div className="dia-row">
                                {/* Toggle */}
                                <label className="toggle-switch">
                                    <input
                                        type="checkbox"
                                        checked={diaData.activo}
                                        onChange={() => toggleDia(diaData.dia)}
                                    />
                                    <span className="toggle-slider"></span>
                                </label>

                                {/* Nombre del día */}
                                <span className="dia-nombre">
                                    {diaData.dia}
                                </span>

                                {/* Rangos de horario */}
                                <div className="rangos-container">
                                    {diaData.rangos.map((rango, index) => (
                                        <div
                                            key={index}
                                            className="rango-horario"
                                        >
                                            <input
                                                type="time"
                                                value={rango.inicio}
                                                onChange={(e) =>
                                                    actualizarRango(
                                                        diaData.dia,
                                                        index,
                                                        "inicio",
                                                        e.target.value,
                                                    )
                                                }
                                                disabled={!diaData.activo}
                                                className="time-input"
                                            />
                                            <span className="separador">-</span>
                                            <input
                                                type="time"
                                                value={rango.fin}
                                                onChange={(e) =>
                                                    actualizarRango(
                                                        diaData.dia,
                                                        index,
                                                        "fin",
                                                        e.target.value,
                                                    )
                                                }
                                                disabled={!diaData.activo}
                                                className="time-input"
                                            />
                                            {diaData.rangos.length > 1 && (
                                                <button
                                                    className="btn-remove-rango"
                                                    onClick={() =>
                                                        eliminarRango(
                                                            diaData.dia,
                                                            index,
                                                        )
                                                    }
                                                    disabled={!diaData.activo}
                                                    title="Eliminar rango"
                                                >
                                                    ×
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                {/* Botones de acción */}
                                <div className="dia-actions">
                                    <button
                                        className="btn-icon add"
                                        onClick={() =>
                                            agregarRango(diaData.dia)
                                        }
                                        disabled={!diaData.activo}
                                        title="Agregar rango de horario"
                                    >
                                        +
                                    </button>
                                    <button
                                        className="btn-icon duplicate"
                                        onClick={() =>
                                            duplicarRangos(diaData.dia)
                                        }
                                        disabled={!diaData.activo}
                                        title="Duplicar a otros días"
                                    >
                                        <svg
                                            width="16"
                                            height="16"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                        >
                                            <rect
                                                x="9"
                                                y="9"
                                                width="13"
                                                height="13"
                                                rx="2"
                                            />
                                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Fechas bloqueadas */}
            <section>
                <div className="section-header">
                    <h2>Fechas no disponibles</h2>
                    <button
                        className="btn warning top-action"
                        onClick={() => setIsBlockModalOpen(true)}
                    >
                        Bloquear fecha
                    </button>
                </div>

                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Fecha</th>
                                <th>Motivo</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {fechasBloqueadas.map((f) => (
                                <tr
                                    key={`${f.fecha.toISOString()}-${f.motivo}`}
                                >
                                    <td>{formatFechaCorta(f.fecha)}</td>
                                    <td>{f.motivo}</td>
                                    <td>
                                        <button
                                            className="btn cancel"
                                            onClick={() =>
                                                eliminarBloqueo(
                                                    f.fecha,
                                                    f.motivo,
                                                )
                                            }
                                        >
                                            Quitar
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Alumnos */}
            <section>
                <h2>Alumnos</h2>

                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Nombre</th>
                                <th>Correo</th>
                                <th>Número</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Juan Pérez</td>
                                <td>juan.perez@email.com</td>
                                <td>+52 123 456 7890</td>
                            </tr>
                            <tr>
                                <td>Ana López</td>
                                <td>ana.lopez@email.com</td>
                                <td>+52 098 765 4321</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Modal: Bloquear fecha */}
            <Modal
                isOpen={isBlockModalOpen}
                onClose={() => setIsBlockModalOpen(false)}
                title="Bloquear fecha"
            >
                <form className="modal-form" onSubmit={agregarBloqueo}>
                    <div className="form-row">
                        <label>Selecciona fecha</label>
                        <Calendario onDateSelect={setCalendarioBloqueo} />
                    </div>
                    <div className="form-row">
                        <label>Motivo</label>
                        <input
                            type="text"
                            value={motivoBloqueo}
                            onChange={(e) => setMotivoBloqueo(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-actions">
                        <button
                            type="button"
                            className="btn cancel"
                            onClick={() => setIsBlockModalOpen(false)}
                        >
                            Cancelar
                        </button>
                        <button type="submit" className="btn primary">
                            Guardar
                        </button>
                    </div>
                </form>
            </Modal>

            {/* Modal: Agendar clase manual */}
            <Modal
                isOpen={isManualClassModalOpen}
                onClose={() => setIsManualClassModalOpen(false)}
                title="Agendar clase"
            >
                <p className="modal-description">
                    Selecciona la fecha y completa los datos de la clase
                </p>
                <form
                    className="grid-clases-admin"
                    onSubmit={agregarClaseManual}
                >
                    <div className="calendario-container">
                        <Calendario onDateSelect={setFechaManual} />
                    </div>
                    <div className="horarios">
                        <span>
                            Horarios disponibles para:{" "}
                            <strong>
                                {fechaManual
                                    ? formatFechaCorta(fechaManual)
                                    : "Selecciona una fecha"}
                            </strong>
                        </span>

                        <div className="contenedor-horarios">
                            {[
                                "9:00 AM",
                                "10:00 AM",
                                "11:00 AM",
                                "12:00 PM",
                                "1:00 PM",
                                "2:00 PM",
                                "3:00 PM",
                                "4:00 PM",
                                "5:00 PM",
                            ].map((hora) => (
                                <div
                                    key={hora}
                                    className={
                                        horaManual === hora
                                            ? "hora selected"
                                            : "hora"
                                    }
                                    onClick={() => setHoraManual(hora)}
                                >
                                    {hora}
                                </div>
                            ))}
                        </div>

                        <div className="form-datos">
                            <div className="form-field">
                                <label>Alumno</label>
                                <select
                                    value={alumnoSeleccionado}
                                    onChange={(e) =>
                                        setAlumnoSeleccionado(e.target.value)
                                    }
                                >
                                    {alumnos.map((al) => (
                                        <option key={al}>{al}</option>
                                    ))}
                                </select>
                            </div>

                            {alumnoSeleccionado === "Otro" && (
                                <div className="form-field">
                                    <label>Nombre del alumno</label>
                                    <input
                                        type="text"
                                        value={alumnoOtro}
                                        onChange={(e) =>
                                            setAlumnoOtro(e.target.value)
                                        }
                                        placeholder="Ingresa el nombre"
                                        required
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="contenedor-boton">
                        <button
                            type="button"
                            className="btn-cancel"
                            onClick={() => setIsManualClassModalOpen(false)}
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            disabled={!fechaManual || !horaManual}
                        >
                            Confirmar clase
                        </button>
                    </div>
                </form>
            </Modal>
        </section>
    );
}
