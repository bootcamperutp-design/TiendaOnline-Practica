import { useEffect, useState } from "react";

import {
    obtenerTodosLosUsuarios,
    activarUsuario,
    desactivarUsuario
} from "../../api/usuarios";

import "./AdminUsuarios.css";

function AdminUsuarios() {

    const [usuarios, setUsuarios] = useState([]);
    const [filtro, setFiltro] = useState("todos");
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    // ==========================================
    // CARGAR USUARIOS
    // ==========================================

    async function cargarUsuarios() {

        try {

            setCargando(true);
            setError("");

            const datos = await obtenerTodosLosUsuarios();

            setUsuarios(datos);

        } catch (error) {

            console.error(error);
            setError("No se pudieron cargar los usuarios.");

        } finally {

            setCargando(false);

        }
    }

    useEffect(() => {

        cargarUsuarios();

    }, []);

    // ==========================================
    // FILTRAR USUARIOS
    // ==========================================

    const usuariosFiltrados = usuarios.filter((usuario) => {

        if (filtro === "activos") {
            return usuario.Activo === 1;
        }

        if (filtro === "desactivados") {
            return usuario.Activo === 0;
        }

        return true;

    });

    // ==========================================
    // ACTIVAR USUARIO
    // ==========================================

    async function manejarActivar(idUsuarios) {

        try {

            await activarUsuario(idUsuarios);

            await cargarUsuarios();

        } catch (error) {

            console.error(error);
            setError("No se pudo activar el usuario.");

        }
    }

    // ==========================================
    // DESACTIVAR USUARIO
    // ==========================================

    async function manejarDesactivar(idUsuarios) {

        const confirmar = window.confirm(
            "¿Deseás desactivar este usuario?"
        );

        if (!confirmar) {
            return;
        }

        try {

            await desactivarUsuario(idUsuarios);

            await cargarUsuarios();

        } catch (error) {

            console.error(error);
            setError("No se pudo desactivar el usuario.");

        }
    }

    // ==========================================
    // RENDERIZADO
    // ==========================================

    return (

        <div className="admin-usuarios">

            <div className="admin-usuarios-encabezado">

                <div>
                    <h1>Administración de usuarios</h1>

                    <p>
                        Gestioná las cuentas de TiendaOnline.
                    </p>
                </div>

            </div>

            <div className="admin-usuarios-filtros">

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

                <p>Cargando usuarios...</p>

            ) : error ? (

                <p>{error}</p>

            ) : (

                <div className="tabla-usuarios-contenedor">

                    <table className="tabla-usuarios">

                        <thead>

                            <tr>
                                <th>ID</th>
                                <th>Nombre</th>
                                <th>Apellido</th>
                                <th>Email</th>
                                <th>Rol</th>
                                <th>Estado</th>
                                <th>Acciones</th>
                            </tr>

                        </thead>

                        <tbody>

                            {usuariosFiltrados.map((usuario) => (

                                <tr key={usuario.idUsuarios}>

                                    <td>{usuario.idUsuarios}</td>

                                    <td>{usuario.Nombre}</td>

                                    <td>{usuario.Apellido}</td>

                                    <td>{usuario.Email}</td>

                                    <td>{usuario.Rol}</td>

                                    <td>
                                        {usuario.Activo === 1
                                            ? "Activo"
                                            : "Desactivado"}
                                    </td>

                                    <td>

                                        {usuario.Activo === 1 ? (

                                            <button
                                                className="btn-desactivar"
                                                onClick={() =>
                                                    manejarDesactivar(usuario.idUsuarios)
                                                }
                                            >
                                                Desactivar
                                            </button>

                                        ) : (

                                            <button
                                                className="btn-activar"
                                                onClick={() =>
                                                    manejarActivar(usuario.idUsuarios)
                                                }
                                            >
                                                Activar
                                            </button>

                                        )}

                                    </td>

                                </tr>

                            ))}

                            {usuariosFiltrados.length === 0 && (

                                <tr>
                                    <td colSpan="7">
                                        No hay usuarios para mostrar.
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

export default AdminUsuarios;
