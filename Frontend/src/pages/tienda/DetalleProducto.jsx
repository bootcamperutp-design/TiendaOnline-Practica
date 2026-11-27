

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { obtenerProducto } from "../../api/productos";
import { obtenerUrlImagen } from "../../api/api";
import { useCarrito } from "../../context/CarritoContext";

function DetalleProducto() {
    const { idProductos } = useParams();

    const {
        carrito,
        agregarAlCarrito,
        obtenerStockDisponible
    } = useCarrito();

    const [producto, setProducto] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [cantidad, setCantidad] = useState(1);
    const [errorAgregar, setErrorAgregar] = useState(false);

    useEffect(() => {
        async function cargarProducto() {
            try {
                setCargando(true);
                setError("");
                setProducto(null);
                setCantidad(1);
                setErrorAgregar(false);

                const datos = await obtenerProducto(idProductos);
                setProducto(datos);
            } catch (error) {
                console.error("Error al cargar el producto:", error);
                setError("No se pudo cargar el producto.");
            } finally {
                setCargando(false);
            }
        }

        cargarProducto();
    }, [idProductos]);

    if (cargando) {
        return (
            <main className="detalle-producto">
                <p>Cargando producto...</p>
            </main>
        );
    }

    if (error || !producto) {
        return (
            <main className="detalle-producto">
                <p>{error || "Producto no encontrado."}</p>

                <Link
                    to="/productos"
                    className="volver-catalogo"
                >
                    Volver al catálogo
                </Link>
            </main>
        );
    }

    // Stock disponible para la compra actual
    const stockDisponible =
        obtenerStockDisponible(producto);

    const disponible = stockDisponible > 0;

    // Ajustar la cantidad al stock disponible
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
        <main className="detalle-producto">
            <Link
                to="/productos"
                className="volver-catalogo"
            >
                ← Volver al catálogo
            </Link>

            <div className="detalle-producto-contenido">
                <div className="detalle-producto-imagen">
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

                <div className="detalle-producto-info">
                    <h1>{producto.Nombre}</h1>

                    <p className="detalle-producto-descripcion">
                        {producto.Descripcion ||
                            "Consultá las características de este producto."}
                    </p>

                    <p className="detalle-producto-precio">
                        {Number(producto.Precio).toLocaleString(
                            "es-AR",
                            {
                                style: "currency",
                                currency: "ARS",
                                maximumFractionDigits: 2
                            }
                        )}
                    </p>

                    <p className="detalle-producto-stock">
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
                                const valor = Number(
                                    e.target.value
                                );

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
                </div>
            </div>
        </main>
    );
}

export default DetalleProducto;


