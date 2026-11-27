import { useState, useEffect } from "react";

import "./DashboardAdmin.css";

import { obtenerEstadisticas } from "../../api/estadisticas";

function DashboardAdmin() {

    // Estado de las estadísticas
    const [estadisticas, setEstadisticas] = useState({
        productos_activos: 0,
        pedidos_registrados: 0,
        usuarios_activos: 0,
        categorias_activas: 0
    });

    // Estado de carga
    const [cargando, setCargando] = useState(true);

    // Estado de error
    const [error, setError] = useState("");

    // Consultar estadísticas al cargar el componente
    useEffect(() => {

        const cargarEstadisticas = async () => {

            try {

                const datos = await obtenerEstadisticas();

                setEstadisticas(datos);

            } catch (error) {

                console.error("Error al obtener estadísticas:", error);

                setError("No se pudieron cargar las estadísticas.");

            } finally {

                setCargando(false);

            }
        };

        cargarEstadisticas();

    }, []);


    return (
        <div className="dashboard-admin">

            {/* ENCABEZADO */}

            <div className="dashboard-titulo">

                <h1>Dashboard</h1>

                <p>
                    Bienvenido al panel de administración
                    de TiendaOnline.
                </p>

            </div>


            {/* INDICADORES */}

            <div className="dashboard-estadisticas">

                <div className="estadistica-card">

                    <div className="estadistica-icono">
                        📦
                    </div>

                    <div>
                        <h3>Productos</h3>

                        <p className="estadistica-numero">
                            {cargando ? "--" : estadisticas.productos_activos}
                        </p>

                        <span>Productos activos</span>
                    </div>

                </div>


                <div className="estadistica-card">

                    <div className="estadistica-icono">
                        🛒
                    </div>

                    <div>
                        <h3>Pedidos</h3>

                        <p className="estadistica-numero">
                            {cargando ? "--" : estadisticas.pedidos_registrados}
                        </p>

                        <span>Pedidos registrados</span>
                    </div>

                </div>


                <div className="estadistica-card">

                    <div className="estadistica-icono">
                        👥
                    </div>

                    <div>
                        <h3>Usuarios</h3>

                        <p className="estadistica-numero">
                            {cargando ? "--" : estadisticas.usuarios_activos}
                        </p>

                        <span>Usuarios activos</span>
                    </div>

                </div>


                <div className="estadistica-card">

                    <div className="estadistica-icono">
                        🏷️
                    </div>

                    <div>
                        <h3>Categorías</h3>

                        <p className="estadistica-numero">
                            {cargando ? "--" : estadisticas.categorias_activas}
                        </p>

                        <span>Categorías activas</span>
                    </div>

                </div>

            </div>


            {/* MENSAJES */}

            {error && (
                <p className="dashboard-error">
                    {error}
                </p>
            )}


            {/* BIENVENIDA */}

            <div className="dashboard-bienvenida">

                <h2>Administración de TiendaOnline</h2>

                <p>
                    Desde este panel podés gestionar los productos,
                    categorías, pedidos y usuarios de la tienda.
                </p>

            </div>

        </div>
    );
}

export default DashboardAdmin;
