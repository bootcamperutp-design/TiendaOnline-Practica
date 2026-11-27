import { Link, useLocation } from "react-router-dom";

import "./ConfirmacionPedido.css";

function ConfirmacionPedido() {
    const location = useLocation();

    const pedido = location.state?.pedido;

    // Si no hay datos del pedido
    if (!pedido) {
        return (
            <main className="confirmacion-pedido">
                <h1>No hay información del pedido</h1>

                <p>
                    No encontramos los datos de la compra realizada.
                </p>

                <Link to="/productos">
                    Volver al catálogo
                </Link>
            </main>
        );
    }

    return (
        <main className="confirmacion-pedido">

            <div className="confirmacion-icono">
                ✓
            </div>

            <h1>¡Compra realizada con éxito!</h1>

            <p className="confirmacion-mensaje">
                Tu pedido fue registrado correctamente.
            </p>

            <section className="confirmacion-datos">

                <h2>Datos del pedido</h2>

                <p>
                    <strong>Número de pedido:</strong>{" "}
                    {pedido.idPedidos}
                </p>

                <p>
                    <strong>Fecha:</strong>{" "}
                    {new Date(pedido.Fecha).toLocaleString("es-AR")}
                </p>

                <p>
                    <strong>Estado:</strong>{" "}
                    {pedido.Estado}
                </p>

            </section>

            <section className="confirmacion-datos">

                <h2>Dirección de entrega</h2>

                <p>{pedido.Direccion}</p>
                <p>{pedido.Ciudad}</p>
                <p>Código postal: {pedido.Codigo_Postal}</p>

            </section>

            <section className="confirmacion-datos">

                <h2>Productos comprados</h2>

                {pedido.detalles.map((detalle) => (
                    <article key={detalle.idDetalle_pedido}>

                        <p>
                            Producto ID: {detalle.Producto_id}
                        </p>

                        <p>
                            Cantidad: {detalle.Cantidad}
                        </p>

                        <p>
                            Precio unitario: {
                                Number(detalle.Precio_unitario).toLocaleString(
                                    "es-AR",
                                    {
                                        style: "currency",
                                        currency: "ARS"
                                    }
                                )
                            }
                        </p>

                        <p>
                            Subtotal: {
                                Number(detalle.Subtotal).toLocaleString(
                                    "es-AR",
                                    {
                                        style: "currency",
                                        currency: "ARS"
                                    }
                                )
                            }
                        </p>

                    </article>
                ))}

                <h2 className="confirmacion-total">
                    Total: {
                        Number(pedido.Total).toLocaleString(
                            "es-AR",
                            {
                                style: "currency",
                                currency: "ARS"
                            }
                        )
                    }
                </h2>

            </section>

            <Link
                to="/productos"
                className="confirmacion-boton"
            >
                Volver al catálogo
            </Link>

        </main>
    );
}

export default ConfirmacionPedido;

