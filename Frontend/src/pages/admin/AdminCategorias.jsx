import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


import {
    obtenerTodasLasCategorias,
    activarCategoria,
    desactivarCategoria
} from "../../api/categorias";

import "./AdminCategorias.css";

function AdminCategorias() {

    const [categorias, setCategorias] = useState([]);
    const [filtro, setFiltro] = useState("todas");
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    // ==================================================
    // CARGAR CATEGORÍAS
    // ==================================================

    const cargarCategorias = async () => {

        try {

            setCargando(true);
            setError("");

            const datos = await obtenerTodasLasCategorias();

            setCategorias(datos);

        } catch (error) {

            console.error(error);
            setError("No se pudieron cargar las categorías.");

        } finally {

            setCargando(false);

        }
    };

    useEffect(() => {
        cargarCategorias();
    }, []);

    // ==================================================
    // FILTRAR CATEGORÍAS
    // ==================================================

    const categoriasFiltradas = categorias.filter((categoria) => {

        if (filtro === "activas") {
            return categoria.Activo === 1;
        }

        if (filtro === "desactivadas") {
            return categoria.Activo === 0;
        }

        return true;
    });

    // ==================================================
    // ACTIVAR / DESACTIVAR
    // ==================================================

    const cambiarEstado = async (categoria) => {

        try {

            if (categoria.Activo === 1) {

                await desactivarCategoria(categoria.idCategorias);

            } else {

                await activarCategoria(categoria.idCategorias);

            }

            await cargarCategorias();

        } catch (error) {

            const mensaje = error.response?.data?.detail;

            alert(
                mensaje || "No se pudo modificar el estado de la categoría."
            );
        }
    };

    // ==================================================
    // RENDERIZADO
    // ==================================================

    if (cargando) {
        return <p>Cargando categorías...</p>;
    }

    return (

        <div className="admin-categorias">

            <div className="admin-categorias-encabezado">

                <div>
                    <h1>Administración de categorías</h1>

                    <p>
                        Gestioná las categorías de productos de la tienda.
                    </p>
                </div>

               <button
                className="btn-nueva-categoria"
                onClick={() => navigate("/admin/categorias/nueva")}
                >
                Nueva categoría
               </button>



            </div>

            {/* FILTROS */}

            <div className="filtros-categorias">

                <button
                    className={filtro === "todas" ? "activo" : ""}
                    onClick={() => setFiltro("todas")}
                >
                    Todas
                </button>

                <button
                    className={filtro === "activas" ? "activo" : ""}
                    onClick={() => setFiltro("activas")}
                >
                    Activas
                </button>

                <button
                    className={filtro === "desactivadas" ? "activo" : ""}
                    onClick={() => setFiltro("desactivadas")}
                >
                    Desactivadas
                </button>

            </div>

            {error && <p className="error-categorias">{error}</p>}

            {/* TABLA */}

            <div className="tabla-categorias-contenedor">

                <table className="tabla-categorias">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Descripción</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>

                        {categoriasFiltradas.length === 0 ? (

                            <tr>
                                <td colSpan="5">
                                    No hay categorías para mostrar.
                                </td>
                            </tr>

                        ) : (

                            categoriasFiltradas.map((categoria) => (

                                <tr key={categoria.idCategorias}>

                                    <td>{categoria.idCategorias}</td>

                                    <td>{categoria.Nombre}</td>

                                    <td>
                                        {categoria.Descripcion || "-"}
                                    </td>

                                    <td>
                                        <span
                                            className={
                                                categoria.Activo === 1
                                                    ? "estado-categoria activa"
                                                    : "estado-categoria desactivada"
                                            }
                                        >
                                            {categoria.Activo === 1
                                                ? "Activa"
                                                : "Desactivada"}
                                        </span>
                                    </td>

                                    <td className="acciones-categorias">

                                        <button className="btn-editar-categoria"
                                            onClick={() => navigate(
                                                `/admin/categorias/editar/${categoria.idCategorias}`
                                            )}
                                        >
                                            Editar
                                        </button>


                                        <button
                                            className={
                                                categoria.Activo === 1
                                                    ? "btn-desactivar-categoria"
                                                    : "btn-activar-categoria"
                                            }
                                            onClick={() => cambiarEstado(categoria)}
                                        >
                                            {categoria.Activo === 1
                                                ? "Desactivar"
                                                : "Activar"}
                                        </button>

                                    </td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default AdminCategorias;

