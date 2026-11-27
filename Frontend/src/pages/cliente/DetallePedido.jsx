import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import { obtenerPedido } from "../../api/pedidos";

import "./DetallePedido.css";

function DetallePedido() {

    const { idPedidos } = useParams();

    const [pedido, setPedido] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    // Obtener el detalle del pedido
    useEffect(() => {

        async function cargarPedido() {

            try {

                const datos = await obtenerPedido(idPedidos);

                setPedido(datos);

            } catch (error) {

                if (error.response?.status === 404) {
                    setError("El pedido no existe o no tenés permiso para consultarlo.");
                } else {
                    setError("No se pudo cargar el detalle del pedido.");
                }

            } finally {

                setCargando(false);

            }
        }

        cargarPedido();

    }, [idPedidos]);

    // Formatear fecha
    function formatearFecha(fecha) {

        return new Date(fecha).toLocaleDateString("es-AR");

    }

    // Formatear importes
    function formatearImporte(importe) {

        return Number(importe).toLocaleString("es-AR", {
            style: "currency",
            currency: "ARS"
        });

    }

    // Mostrar estado de carga
    if (cargando) {

        return <p>Cargando detalle del pedido...</p>;

    }

    // Mostrar errores
    if (error) {

        return (

            <div className="detalle-pedido-error">

                <h2>No se pudo consultar el pedido</h2>

                <p>{error}</p>

                <Link to="/cliente/mis-pedidos">
                    Volver a mis pedidos
                </Link>

            </div>

        );

    }

    return (

        <div className="detalle-pedido">

            <section className="detalle-pedido-encabezado">

                <h1>Detalle del pedido #{pedido.idPedidos}</h1>

                <p>
                    Fecha: {formatearFecha(pedido.Fecha)}
                </p>

                <p>
                    Estado: {pedido.Estado}
                </p>

              



            </section>
            

            <section className="detalle-pedido-productos">

                <h2>Productos comprados</h2>

                {pedido.detalles.map((detalle) => (

                    <article
                        className="detalle-pedido-producto"
                        key={detalle.idDetalle_pedido}
                    >

                        <div className="detalle-pedido-producto-info">

                            <h3>
                                {detalle.producto.Nombre}
                            </h3>

                            <p>
                                Cantidad: {detalle.Cantidad}
                            </p>

                            <p>
                                Precio unitario:{" "}
                                {formatearImporte(detalle.Precio_unitario)}
                            </p>

                        </div>

                        <div className="detalle-pedido-subtotal">

                            <span>Subtotal</span>

                            <strong>
                                {formatearImporte(detalle.Subtotal)}
                            </strong>

                        </div>

                    </article>

                ))}

            </section>

            <section className="detalle-pedido-total">

                <span>Total del pedido  </span>

                <strong>
                    {formatearImporte(pedido.Total)}
                </strong>

            </section>
               <div id="contenedor-boton">
               <Link
                to="/cliente/mis-pedidos"
                className="detalle-pedido-volver"
                >
                Volver a Mis Pedidos
                </Link>
                </div>
           

        </div>

    );

}

export default DetallePedido;

