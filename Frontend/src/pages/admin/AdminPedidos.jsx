import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    obtenerTodosLosPedidos
} from "../../api/pedidos";

import "./AdminPedidos.css";

function AdminPedidos() {

    const [pedidos, setPedidos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();


    // ==========================================
    // CARGAR PEDIDOS
    // ==========================================

    async function cargarPedidos() {

        try {

            setCargando(true);
            setError("");

            const datos = await obtenerTodosLosPedidos();

            setPedidos(datos);

        } catch (error) {

            console.error(error);
            setError("No se pudieron cargar los pedidos.");

        } finally {

            setCargando(false);

        }
    }


    useEffect(() => {

        cargarPedidos();

    }, []);


    // ==========================================
    // RENDERIZADO
    // ==========================================

    return (

        <div className="admin-pedidos">

            <div className="admin-pedidos-encabezado">

                <h1>Administración de pedidos</h1>

                <p>
                    Gestioná los pedidos realizados por los clientes.
                </p>

            </div>


            {cargando ? (

                <p>Cargando pedidos...</p>

            ) : error ? (

                <p>{error}</p>

            ) : (

                <div className="tabla-pedidos-contenedor">

                    <table className="tabla-pedidos">

                        <thead>

                            <tr>
                                <th>Número</th>
                                <th>Usuario</th>
                                <th>Fecha</th>
                                <th>Total</th>
                                <th>Estado</th>
                                <th>Acciones</th>
                            </tr>

                        </thead>


                        <tbody>

                            {pedidos.map((pedido) => (

                                <tr key={pedido.idPedidos}>

                                    <td>
                                        {pedido.idPedidos}
                                    </td>

                                    <td>
                                    {pedido.usuario.Nombre} {pedido.usuario.Apellido}
                                    </td>



                                    <td>
                                        {new Date(pedido.Fecha).toLocaleDateString("es-AR")}
                                    </td>

                                    <td>
                                        ${Number(pedido.Total).toLocaleString("es-AR")}
                                    </td>

                                    <td>
                                        {pedido.Estado}
                                    </td>

                                    <td>

                                        <button
                                            className="btn-ver-pedido"
                                            onClick={() =>
                                                navigate(`/admin/pedidos/${pedido.idPedidos}`)
                                            }
                                        >
                                            Ver detalle
                                        </button>

                                    </td>

                                </tr>

                            ))}


                            {pedidos.length === 0 && (

                                <tr>

                                    <td colSpan="6">
                                        No hay pedidos registrados.
                                    </td>

                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            )}

        </div>

    );

}

export default AdminPedidos;

