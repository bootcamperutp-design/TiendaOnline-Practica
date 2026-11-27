
import { Link } from "react-router-dom";
import { obtenerUrlImagen } from "../../api/api";
import { useCarrito } from "../../context/CarritoContext";

function Carrito() {
    const {
        carrito,
        cambiarCantidad,
        eliminarDelCarrito,
        vaciarCarrito,
        total
    } = useCarrito();

    if (carrito.length === 0) {
        return (
            <main className="carrito">
                <h1>Mi carrito</h1>

                <p>Tu carrito está vacío.</p>

                <Link
                    to="/productos"
                    className="carrito-boton"
                >
                    Explorar productos
                </Link>
            </main>
        );
    }

    return (
        <main className="carrito">
            <h1>Mi carrito</h1>

            <div className="carrito-lista">
                {carrito.map((producto) => {
                    const subtotal =
                        Number(producto.Precio) *
                        Number(producto.cantidad);

                    return (
                        <article
                            className="carrito-producto"
                            key={producto.idProductos}
                        >
                            <div className="carrito-imagen">
                                {producto.Imagen ? (
                                    <img
                                        src={obtenerUrlImagen(
                                            producto.Imagen
                                        )}
                                        alt={producto.Nombre}
                                    />
                                ) : (
                                    <div className="producto-sin-imagen">
                                        Sin imagen
                                    </div>
                                )}
                            </div>

                            <div className="carrito-producto-info">
                                <h2>{producto.Nombre}</h2>

                                <p>
                                    Precio unitario:{" "}
                                    {Number(
                                        producto.Precio
                                    ).toLocaleString("es-AR", {
                                        style: "currency",
                                        currency: "ARS"
                                    })}
                                </p>

                                <label>
                                    Cantidad:
                                    <input
                                        className="producto-cantidad"
                                        type="number"
                                        min="1"
                                        max={producto.Stock}
                                        value={producto.cantidad}
                                        onChange={(e) => {
                                            const valor = Number(
                                                e.target.value
                                            );

                                            if (valor >= 1) {
                                                cambiarCantidad(
                                                    producto.idProductos,
                                                    Math.min(
                                                        Math.floor(valor),
                                                        Number(producto.Stock)
                                                    )
                                                );
                                            }
                                        }}
                                    />
                                </label>

                                <p className="carrito-subtotal">
                                    Subtotal:{" "}
                                    {subtotal.toLocaleString(
                                        "es-AR",
                                        {
                                            style: "currency",
                                            currency: "ARS"
                                        }
                                    )}
                                </p>

                                <button
                                    type="button"
                                    className="carrito-eliminar"
                                    onClick={() =>
                                        eliminarDelCarrito(
                                            producto.idProductos
                                        )
                                    }
                                >
                                    Eliminar
                                </button>
                            </div>
                        </article>
                    );
                })}
            </div>

            <section className="carrito-resumen">
                <h2>
                    Total:{" "}
                    {total.toLocaleString("es-AR", {
                        style: "currency",
                        currency: "ARS"
                    })}
                </h2>

                <button
                    type="button"
                    className="carrito-vaciar"
                    onClick={vaciarCarrito}
                >
                    Vaciar carrito
                </button>

                <Link
                    to="/productos"
                    className="carrito-boton"
                >
                    Seguir comprando
                </Link>


                <Link to="/checkout" className="carrito-boton">
                    Finalizar compra
                </Link>



            </section>
        </main>
    );
}

export default Carrito;
