import { useEffect, useState } from "react";
import Calendario from "./Calendario";

export default function Agenda({ onConfirm }) {
    const [selected, setSelected] = useState(null);
    const [selectedDate, setSelectedDate] = useState(null);
    const [horarios, setHorarios] = useState([]);
    const [loadingHorarios, setLoadingHorarios] = useState(false);

    useEffect(() => {
        if (!selectedDate) return;

        const fetchHorarios = async () => {
            setLoadingHorarios(true);
            try {
                const res = await fetch(
                    `http://localhost:3000/api/horarios?fecha=${
                        selectedDate.toISOString().split("T")[0]
                    }`,
                );
                const data = await res.json();
                setHorarios(data || []);
            } catch (error) {
                console.error("Error fetching horarios:", error);
                setHorarios([]);
            } finally {
                setLoadingHorarios(false);
            }
        };

        fetchHorarios();
    }, [selectedDate]);

    return (
        <section className="seccion-clases">
            <p>Selecciona la fecha y hora que prefieras para tu clase</p>
            <div className="grid-clases">
                <div className="calendario-container">
                    <Calendario onDateSelect={setSelectedDate} />
                </div>
                <div className="horarios">
                    <span>
                        Horarios Disponibles para:{" "}
                        <strong>
                            {selectedDate
                                ? selectedDate.toLocaleDateString("es-MX", {
                                      weekday: "long",
                                      day: "numeric",
                                      month: "long",
                                  })
                                : "Selecciona una fecha"}
                        </strong>
                    </span>
                    {loadingHorarios ? (
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                height: "150px",
                            }}
                        >
                            <div className="loader"></div>
                        </div>
                    ) : (
                        <div className="contenedor-horarios">
                            {horarios.map((hora) => (
                                <div
                                    className={
                                        selected === hora
                                            ? "hora selected"
                                            : "hora"
                                    }
                                    key={hora}
                                    onClick={() => setSelected(hora)}
                                >
                                    {hora}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                <div className="contenedor-boton">
                    <button
                        onClick={() => {
                            if (selected && selectedDate && onConfirm) {
                                onConfirm({
                                    date: selectedDate,
                                    time: selected,
                                });
                            }
                        }}
                        disabled={!selected || !selectedDate}
                    >
                        Confirmar horario
                    </button>
                </div>
            </div>
        </section>
    );
}
