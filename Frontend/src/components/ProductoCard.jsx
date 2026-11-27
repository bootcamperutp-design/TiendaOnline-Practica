import { useState } from "react";
import { Link } from "react-router-dom";
import { obtenerUrlImagen } from "../api/api";
import { useCarrito } from "../context/CarritoContext";

function ProductoCard({ producto }) {
    const {
        carrito,
        agregarAlCarrito,
        obtenerStockDisponible
    } = useCarrito();

    const [cantidad, setCantidad] = useState(1);
    const [errorAgregar, setErrorAgregar] = useState(false);

    // Stock disponible para la compra actual
    const stockDisponible =
        obtenerStockDisponible(producto);

    const disponible = stockDisponible > 0;

    // Ajustar la cantidad seleccionada al stock disponible
    const cantidadSeleccionada = Math.min(
        cantidad,
        Math.max(stockDisponible, 1)
    );

    const enCarrito = carrito.some(
        (item) =>
            Number(item.idProductos) ===
            Number(producto.idProductos)
    );

    function manejarAgregar() {
        if (!disponible) {
            return;
        }

        const agregado = agregarAlCarrito(
            producto,
            cantidadSeleccionada
        );

        setErrorAgregar(!agregado);
    }

    return (
        <article className="producto-card">
            <div className="producto-imagen">
                {producto.Imagen ? (
                    <img
                        src={obtenerUrlImagen(producto.Imagen)}
                        alt={producto.Nombre}
                    />
                ) : (
                    <div className="producto-sin-imagen">
                        Sin imagen disponible
                    </div>
                )}
            </div>

            <div className="producto-info">
                <h2>{producto.Nombre}</h2>

                <p className="producto-descripcion">
                    {producto.Descripcion ||
                        "Consultá las características de este producto."}
                </p>

                <p className="producto-precio">
                    {Number(producto.Precio).toLocaleString(
                        "es-AR",
                        {
                            style: "currency",
                            currency: "ARS",
                            maximumFractionDigits: 2
                        }
                    )}
                </p>

                <p className="producto-stock">
                    {disponible
                        ? `Stock disponible: ${stockDisponible} ${
                            stockDisponible === 1
                                ? "unidad"
                                : "unidades"
                        }`
                        : "Sin stock disponible"}
                </p>

                <label>
                    Cantidad:
                    <input
                        className="producto-cantidad"
                        type="number"
                        min="1"
                        max={stockDisponible}
                        value={cantidadSeleccionada}
                        disabled={!disponible}
                        onChange={(e) => {
                            const valor = Number(e.target.value);

                            setCantidad(
                                Math.max(
                                    1,
                                    Math.min(
                                        valor || 1,
                                        stockDisponible
                                    )
                                )
                            );

                            setErrorAgregar(false);
                        }}
                    />
                </label>

                <button
                    type="button"
                    className={`producto-boton ${
                        enCarrito
                            ? "producto-boton-agregado"
                            : ""
                    }`}
                    disabled={!disponible}
                    onClick={manejarAgregar}
                >
                    {!disponible
                        ? "Sin stock"
                        : enCarrito
                            ? "✓ En el carrito"
                            : errorAgregar
                                ? "No se pudo agregar"
                                : "Agregar al carrito"}
                </button>

                <Link
                    to={`/productos/${producto.idProductos}`}
                    className="producto-boton"
                >
                    Ver producto
                </Link>
            </div>
        </article>
    );
}

export default ProductoCard;

