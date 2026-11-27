import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { obtenerMisPedidos } from "../../api/pedidos";

import "./MisPedidos.css";

function MisPedidos() {

    const [pedidos, setPedidos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        async function cargarPedidos() {

            try {
                const datos = await obtenerMisPedidos();
                setPedidos(datos);

            } catch (error) {
                setError("No se pudieron cargar tus pedidos.");

            } finally {
                setCargando(false);
            }
        }

        cargarPedidos();

    }, []);

    // Formatear fecha
    function formatearFecha(fecha) {

        return new Date(fecha).toLocaleDateString("es-AR");
    }

    // Formatear importe
    function formatearImporte(total) {

        return Number(total).toLocaleString("es-AR", {
            style: "currency",
            currency: "ARS"
        });
    }

    return (

        <div className="mis-pedidos">

            <section className="mis-pedidos-encabezado">

                <h1>Mis pedidos</h1>

                <p>
                    Consultá el historial de tus compras realizadas
                    en TiendaOnline.
                </p>

            </section>

            {/* Estado de carga */}

            {cargando && (
                <p>Cargando tus pedidos...</p>
            )}

            {/* Mensaje de error */}

            {error && (
                <p className="mis-pedidos-error">
                    {error}
                </p>
            )}

            {/* Cuando no existen pedidos */}

            {!cargando && !error && pedidos.length === 0 && (

                <div className="mis-pedidos-vacio">

                    <h2>Todavía no realizaste compras</h2>

                    <p>
                        Cuando realices tu primer pedido,
                        aparecerá en esta sección.
                    </p>

                </div>

            )}

            {/* Listado de pedidos */}

            {!cargando && !error && pedidos.length > 0 && (

                <section className="mis-pedidos-listado">

                    {pedidos.map((pedido) => (

                        <article
                            className="mis-pedidos-tarjeta"
                            key={pedido.idPedidos}
                        >

                            <div className="mis-pedidos-info">

                                <h2>
                                    Pedido #{pedido.idPedidos}
                                </h2>

                                <p>
                                    Fecha: {formatearFecha(pedido.Fecha)}
                                </p>

                                <p>
                                    Estado: {pedido.Estado}
                                </p>

                            </div>

                            <div className="mis-pedidos-total">

                                <span>Total</span>

                                <strong>
                                    {formatearImporte(pedido.Total)}
                                </strong>

                            </div>

                            {/* Enlace al detalle del pedido */}

                            <Link
                                to={`/cliente/mis-pedidos/${pedido.idPedidos}`}
                                className="mis-pedidos-ver-detalle"
                            >
                                Ver detalle
                            </Link>

                        </article>

                    ))}

                </section>

            )}

               <div id="contenedor-boton">
               <Link
                to="/cliente/mi-cuenta"
                className="pedido-volver"
                >
                Volver a Mi Cuenta
                </Link>
                </div>







        </div>
    );
}

export default MisPedidos;
