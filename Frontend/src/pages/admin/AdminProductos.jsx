
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    obtenerTodosLosProductos,
    activarProducto,
    desactivarProducto
} from "../../api/productos";

import "./AdminProductos.css";

function AdminProductos() {

    const navigate = useNavigate();
    const [productos, setProductos] = useState([]);
    const [filtro, setFiltro] = useState("todos");
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    // ==========================================
    // CARGAR PRODUCTOS
    // ==========================================

    async function cargarProductos() {

        try {

            setCargando(true);
            setError("");

            const datos = await obtenerTodosLosProductos();

            setProductos(datos);

        } catch (error) {

            console.error(error);
            setError("No se pudieron cargar los productos.");

        } finally {

            setCargando(false);

        }
    }

    useEffect(() => {

        cargarProductos();

    }, []);

    // ==========================================
    // FILTRAR PRODUCTOS
    // ==========================================

    const productosFiltrados = productos.filter((producto) => {

        if (filtro === "activos") {
            return producto.Activo === 1;
        }

        if (filtro === "desactivados") {
            return producto.Activo === 0;
        }

        return true;

    });

    // ==========================================
    // ACTIVAR PRODUCTO
    // ==========================================

    async function manejarActivar(idProductos) {

        try {

            await activarProducto(idProductos);

            await cargarProductos();

        } catch (error) {

            console.error(error);
            setError("No se pudo activar el producto.");

        }
    }

    // ==========================================
    // DESACTIVAR PRODUCTO
    // ==========================================

    async function manejarDesactivar(idProductos) {

        const confirmar = window.confirm(
            "¿Deseás desactivar este producto?"
        );

        if (!confirmar) {
            return;
        }

        try {

            await desactivarProducto(idProductos);

            await cargarProductos();

        } catch (error) {

            console.error(error);
            setError("No se pudo desactivar el producto.");

        }
    }

    // ==========================================
    // RENDERIZADO
    // ==========================================

    return (

        <div className="admin-productos">

            <div className="admin-productos-encabezado">

                <div>
                    <h1>Administración de productos</h1>

                    <p>
                        Gestioná los productos de TiendaOnline.
                    </p>
                </div>

                <button
                    className="btn-nuevo-producto"
                    onClick={() => navigate("/admin/productos/nuevo")}
                >
                    + Nuevo producto
                </button>

            </div>

            <div className="admin-productos-filtros">

                <button
                    onClick={() => setFiltro("todos")}
                >
                    Todos
                </button>

                <button
                    onClick={() => setFiltro("activos")}
                >
                    Activos
                </button>

                <button
                    onClick={() => setFiltro("desactivados")}
                >
                    Desactivados
                </button>

            </div>

            {cargando ? (

                <p>Cargando productos...</p>

            ) : error ? (

                <p>{error}</p>

            ) : (

                <div className="tabla-productos-contenedor">

                    <table className="tabla-productos">

                        <thead>

                            <tr>
                                <th>ID</th>
                                <th>Nombre</th>
                                <th>Precio</th>
                                <th>Stock</th>
                                <th>Estado</th>
                                <th>Acciones</th>
                            </tr>

                        </thead>

                        <tbody>

                            {productosFiltrados.map((producto) => (

                                <tr key={producto.idProductos}>

                                    <td>{producto.idProductos}</td>

                                    <td>{producto.Nombre}</td>

                                    <td>
                                        ${Number(producto.Precio).toLocaleString("es-AR")}
                                    </td>

                                    <td>{producto.Stock}</td>

                                    <td>
                                        {producto.Activo === 1
                                            ? "Activo"
                                            : "Desactivado"}
                                    </td>

                                    <td>

                                       {producto.Activo === 1 ? (

                                        <button
                                            className="btn-desactivar"
                                            onClick={() =>
                                                manejarDesactivar(producto.idProductos)
                                            }
                                        >
                                            Desactivar
                                        </button>

                                    ) : (

                                        <button
                                            className="btn-activar"
                                            onClick={() =>
                                                manejarActivar(producto.idProductos)
                                            }
                                        >
                                            Activar
                                        </button>

                                    )}

                                        <button
                                            className="btn-editar"
                                            onClick={() => navigate(`/admin/productos/editar/${producto.idProductos}`)}
                                        >
                                            Editar
                                        </button>

                                    </td>

                                </tr>

                            ))}

                            {productosFiltrados.length === 0 && (

                                <tr>
                                    <td colSpan="6">
                                        No hay productos para mostrar.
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

export default AdminProductos;
