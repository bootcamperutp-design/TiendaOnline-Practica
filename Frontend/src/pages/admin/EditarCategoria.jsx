import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    obtenerCategoria,
    modificarCategoria
} from "../../api/categorias";

import "./EditarCategoria.css";

function EditarCategoria() {

    const navigate = useNavigate();
    const { idCategorias } = useParams();

    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");

    const [cargando, setCargando] = useState(true);
    const [guardando, setGuardando] = useState(false);
    const [error, setError] = useState("");

    // Cargar los datos de la categoría
    useEffect(() => {

        const cargarCategoria = async () => {

            try {

                setCargando(true);
                setError("");

                const categoria = await obtenerCategoria(idCategorias);

                setNombre(categoria.Nombre);
                setDescripcion(categoria.Descripcion || "");

            } catch (error) {

                console.error(error);

                setError(
                    error.response?.data?.detail ||
                    "No se pudo cargar la categoría."
                );

            } finally {

                setCargando(false);

            }
        };

        cargarCategoria();

    }, [idCategorias]);

    // Guardar los cambios
    const manejarSubmit = async (e) => {

        e.preventDefault();

        if (!nombre.trim()) {
            setError("El nombre de la categoría es obligatorio.");
            return;
        }

        try {

            setGuardando(true);
            setError("");

            await modificarCategoria(idCategorias, {
                Nombre: nombre.trim(),
                Descripcion: descripcion.trim() || null
            });

            navigate("/admin/categorias");

        } catch (error) {

            console.error(error);

            setError(
                error.response?.data?.detail ||
                "No se pudo modificar la categoría."
            );

        } finally {

            setGuardando(false);

        }
    };

    if (cargando) {
        return <p>Cargando categoría...</p>;
    }

    return (

        <div className="editar-categoria">

            <div className="editar-categoria-encabezado">

                <h1>Editar categoría</h1>

                <p>
                    Modificá los datos de la categoría seleccionada.
                </p>

            </div>

            {error && (
                <p className="error-editar-categoria">
                    {error}
                </p>
            )}

            <form
                className="formulario-editar-categoria"
                onSubmit={manejarSubmit}
            >

                <div className="campo-editar-categoria">

                    <label>Nombre</label>

                    <input
                        type="text"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        placeholder="Nombre de la categoría"
                        maxLength={100}
                    />

                </div>

                <div className="campo-editar-categoria">

                    <label>Descripción</label>

                    <textarea
                        value={descripcion}
                        onChange={(e) => setDescripcion(e.target.value)}
                        placeholder="Descripción de la categoría"
                        rows="4"
                    />

                </div>

                <div className="acciones-editar-categoria">

                    <button
                        type="button"
                        className="btn-cancelar-editar-categoria"
                        onClick={() => navigate("/admin/categorias")}
                    >
                        Cancelar
                    </button>

                    <button
                        type="submit"
                        className="btn-guardar-editar-categoria"
                        disabled={guardando}
                    >
                        {guardando ? "Guardando..." : "Guardar cambios"}
                    </button>

                </div>

            </form>

        </div>

    );
}

export default EditarCategoria;
