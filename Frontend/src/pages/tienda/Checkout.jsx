import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import { useCarrito } from "../../context/CarritoContext";
import { crearPedido } from "../../api/pedidos";

import "./Checkout.css";

function Checkout() {

    const { usuario, token } = useAuth();

    const {
        carrito,
        total,
        vaciarCarrito
    } = useCarrito();

    const navigate = useNavigate();

    const [direccion, setDireccion] = useState("");
    const [ciudad, setCiudad] = useState("");
    const [codigoPostal, setCodigoPostal] = useState("");

    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    // Verificar que el usuario esté autenticado
    useEffect(() => {

        if (!usuario) {
            navigate("/login");
        }

    }, [usuario, navigate]);

    // Verificar que el usuario y el carrito sean válidos
    if (!usuario) {
        return null;
    }

    if (carrito.length === 0) {
        return (
            <main className="checkout">
                <h1>Tu carrito está vacío</h1>

                <button
                    type="button"
                    onClick={() => navigate("/productos")}
                >
                    Volver al catálogo
                </button>
            </main>
        );
    }

    // Confirmar pedido
    async function manejarConfirmacion(evento) {

        evento.preventDefault();

        setError("");
        setCargando(true);

        const pedido = {

            detalles: carrito.map((producto) => ({
                idProducto: producto.idProductos,
                cantidad: producto.cantidad
            })),

            Direccion: direccion,
            Ciudad: ciudad,
            Codigo_Postal: codigoPostal,
            Metodo_pago: "Pendiente"

        };

        try {

            const respuesta = await crearPedido(pedido, token);

            // Vaciar el carrito después de registrar el pedido
            vaciarCarrito();

            // Navegar a la página de confirmación
            navigate("/confirmacion-pedido", {
                state: {
                    pedido: respuesta
                }
            });

        } catch (error) {

            setError(
                error.response?.data?.detail ||
                "No se pudo confirmar el pedido."
            );

        } finally {

            setCargando(false);

        }

    }

    return (

        <main className="checkout">

            <h1>Finalizar compra</h1>

            <form onSubmit={manejarConfirmacion}>

                <section>

                    <h2>Datos del cliente</h2>

                    <p>Nombre: {usuario.Nombre}</p>
                    <p>Apellido: {usuario.Apellido}</p>
                    <p>Email: {usuario.Email}</p>

                </section>

                <section>

                    <h2>Dirección de entrega</h2>

                    <div>

                        <label htmlFor="direccion">
                            Calle y número
                        </label>

                        <input
                            id="direccion"
                            type="text"
                            value={direccion}
                            onChange={(e) => setDireccion(e.target.value)}
                            required
                        />

                    </div>

                    <div>

                        <label htmlFor="ciudad">
                            Localidad
                        </label>

                        <input
                            id="ciudad"
                            type="text"
                            value={ciudad}
                            onChange={(e) => setCiudad(e.target.value)}
                            required
                        />

                    </div>

                    <div>

                        <label htmlFor="codigoPostal">
                            Código postal
                        </label>

                        <input
                            id="codigoPostal"
                            type="text"
                            value={codigoPostal}
                            onChange={(e) => setCodigoPostal(e.target.value)}
                            required
                        />

                    </div>

                </section>

                <section>

                    <h2>Resumen del pedido</h2>

                    {carrito.map((producto) => (

                        <article key={producto.idProductos}>

                            <p>{producto.Nombre}</p>

                            <p>
                                Cantidad: {producto.cantidad}
                            </p>

                            <p>
                                Subtotal: {
                                    (
                                        Number(producto.Precio) *
                                        Number(producto.cantidad)
                                    ).toLocaleString("es-AR", {
                                        style: "currency",
                                        currency: "ARS"
                                    })
                                }
                            </p>

                        </article>

                    ))}

                    <h3>
                        Total: {
                            total.toLocaleString("es-AR", {
                                style: "currency",
                                currency: "ARS"
                            })
                        }
                    </h3>

                </section>

                {error && (
                    <p role="alert">
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={cargando}
                >

                    {cargando
                        ? "Procesando pedido..."
                        : "Confirmar compra"
                    }

                </button>

            </form>

        </main>

    );

}

export default Checkout;

