
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { obtenerPedidoAdministracion, actualizarEstadoPedido } from "../../api/pedidos";

import "./AdminDetallePedido.css";

function AdminDetallePedido() {

    const { idPedidos } = useParams();
    const navigate = useNavigate();

    const [pedido, setPedido] = useState(null);
    
    const [nuevoEstado, setNuevoEstado] = useState("");
    const [guardandoEstado, setGuardandoEstado] = useState(false);
    const [mensaje, setMensaje] = useState("");
   
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        async function cargarPedido() {

            try {

                setCargando(true);
                setError("");

                const datos = await obtenerPedidoAdministracion(idPedidos);

                setPedido(datos);
                setNuevoEstado(datos.Estado);

            } catch (error) {

                console.error(error);
                setError("No se pudo cargar el pedido.");

            } finally {

                setCargando(false);

            }
        }

        cargarPedido();

    }, [idPedidos]);

    async function cambiarEstado() {

        try {

            setGuardandoEstado(true);
            setMensaje("");

            const pedidoActualizado = await actualizarEstadoPedido(
                idPedidos,
                nuevoEstado
            );

            setPedido({
                ...pedido,
                Estado: pedidoActualizado.Estado
            });

            setMensaje("Estado actualizado correctamente.");

        } catch (error) {

            console.error(error);

            setMensaje("No se pudo actualizar el estado.");

        } finally {

            setGuardandoEstado(false);

        }
    }


    if (cargando) {
        return <p>Cargando pedido...</p>;
    }

    if (error) {
        return (
            <div className="admin-detalle-pedido">
                <p>{error}</p>

                <button onClick={() => navigate("/admin/pedidos")}>
                    Volver a pedidos
                </button>
            </div>
        );
    }


    return (

        <div className="admin-detalle-pedido">

            <div className="detalle-pedido-encabezado">

                <div>
                    <h1>Pedido #{pedido.idPedidos}</h1>
                    <p>Detalle del pedido realizado por el cliente.</p>
                </div>

                <button
                    onClick={() => navigate("/admin/pedidos")}
                >
                    Volver
                </button>

            </div>


            <section className="detalle-pedido-seccion">

                <h2>Información del pedido</h2>

                <p>
                    <strong>Cliente:</strong>{" "}
                    {pedido.usuario.Nombre} {pedido.usuario.Apellido}
                </p>

                <p>
                    <strong>Fecha:</strong>{" "}
                    {new Date(pedido.Fecha).toLocaleDateString("es-AR")}
                </p>

                <div className="campo-estado-pedido">

                    <strong>Estado:</strong>

                    <select
                        value={nuevoEstado}
                        onChange={(e) => setNuevoEstado(e.target.value)}
                    >
                        <option value="Pendiente">Pendiente</option>
                        <option value="Pagado">Pagado</option>
                        <option value="Confirmado">Confirmado</option>
                        <option value="En preparación">En preparación</option>
                        <option value="Enviado">Enviado</option>
                        <option value="Entregado">Entregado</option>
                        <option value="Cancelado">Cancelado</option>
                    </select>

                    <button
                        onClick={cambiarEstado}
                        disabled={guardandoEstado || nuevoEstado === pedido.Estado}
                    >
                        {guardandoEstado ? "Guardando..." : "Actualizar estado"}
                    </button>

                </div>

                {mensaje && <p>{mensaje}</p>}





                <p>
                    <strong>Dirección:</strong>{" "}
                    {pedido.Direccion || "No informada"}
                </p>

                <p>
                    <strong>Ciudad:</strong>{" "}
                    {pedido.Ciudad || "No informada"}
                </p>

                <p>
                    <strong>Código postal:</strong>{" "}
                    {pedido.Codigo_Postal || "No informado"}
                </p>

                <p>
                    <strong>Método de pago:</strong>{" "}
                    {pedido.Metodo_pago || "No informado"}
                </p>

            </section>


            <section className="detalle-pedido-seccion">

                <h2>Productos del pedido</h2>

                <div className="tabla-detalle-pedido-contenedor">

                    <table className="tabla-detalle-pedido">

                        <thead>
                            <tr>
                                <th>Producto</th>
                                <th>Cantidad</th>
                                <th>Precio unitario</th>
                                <th>Subtotal</th>
                            </tr>
                        </thead>

                        <tbody>

                            {pedido.detalles.map(detalle => (

                                <tr key={detalle.idDetalle_pedido}>

                                    <td>{detalle.producto.Nombre}</td>

                                    <td>{detalle.Cantidad}</td>

                                    <td>
                                        ${Number(detalle.Precio_unitario).toLocaleString("es-AR")}
                                    </td>

                                    <td>
                                        ${Number(detalle.Subtotal).toLocaleString("es-AR")}
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

                <div className="detalle-pedido-total">

                    <strong>
                        Total del pedido:
                    </strong>

                    <span>
                        ${Number(pedido.Total).toLocaleString("es-AR")}
                    </span>

                </div>

            </section>

        </div>

    );
}

export default AdminDetallePedido;
