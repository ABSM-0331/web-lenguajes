import { useEffect, useRef, useState } from "react";
import { Calendar } from "vanilla-calendar-pro";
import "vanilla-calendar-pro/styles/index.css";
import "./css/Calendario.css";
export default function Calendario({ onDateSelect }) {
    const ref = useRef(null);
    const calendarInstanceRef = useRef(null);
    const [diasDeshabilitados, setDiasDeshabilitados] = useState([]);
    const [fechasDeshabilitadas, setFechasDeshabilitadas] = useState([]);
    const [dataLoaded, setDataLoaded] = useState(false);

    // Fetch de días deshabilitados al montar el componente
    useEffect(() => {
        const fetchDiasDeshabilitados = async () => {
            try {
                const res = await fetch(
                    `http://localhost:3000/api/horarios/dias-bloqueados`,
                );
                const data = await res.json();
                setDiasDeshabilitados(data || []);
            } catch (error) {
                console.error("Error fetching dias bloqueados:", error);
                setDiasDeshabilitados([]);
            }
        };
        const fetchFechasDesHabilitadas = async () => {
            try {
                const res = await fetch(
                    `http://localhost:3000/api/horarios/fechas-bloqueadas`,
                );
                const data = await res.json();
                setFechasDeshabilitadas(data || []);
            } catch (error) {
                console.error("Error fetching fechas bloqueadas:", error);
                setFechasDeshabilitadas([]);
            }
        };

        Promise.all([
            fetchDiasDeshabilitados(),
            fetchFechasDesHabilitadas(),
        ]).then(() => {
            setDataLoaded(true);
        });
    }, []);

    // Inicializar calendario cuando los datos estén cargados
    useEffect(() => {
        if (!ref.current) return;

        const config = {
            locale: "es",
            selectedTheme: "light",
            disableDatesPast: true,
            disableAllDates: !dataLoaded,
            styles: {
                dateBtn: "boton-fecha",
                monthsMonth: "boton-mes",
                yearsYear: "boton-anio",
            },
            onClickDate: (date) => {
                const fecha = date?.context?.selectedDates?.[0];
                if (!fecha) return;
                let [anio, mes, dia] = fecha.split("-");
                onDateSelect(new Date(anio, mes - 1, dia));
            },
        };

        // Solo agrega los parámetros si tienen datos
        if (diasDeshabilitados.length > 0) {
            config.disableWeekdays = diasDeshabilitados;
        }
        if (fechasDeshabilitadas.length > 0) {
            config.disableDates = fechasDeshabilitadas;
        }

        const instance = new Calendar(ref.current, config);
        calendarInstanceRef.current = instance;
        instance.init();
    }, [dataLoaded, diasDeshabilitados, fechasDeshabilitadas]);

    // Cleanup solo en desmontaje
    useEffect(() => {
        return () => {
            if (calendarInstanceRef.current) {
                calendarInstanceRef.current.destroy();
            }
        };
    }, []);

    return (
        <>
            <div ref={ref}></div>
        </>
    );
}
