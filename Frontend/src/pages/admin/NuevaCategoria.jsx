import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { crearCategoria } from "../../api/categorias";

import "./NuevaCategoria.css";

function NuevaCategoria() {

    const navigate = useNavigate();

    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");

    const [guardando, setGuardando] = useState(false);
    const [error, setError] = useState("");

    // ==========================================
    // GUARDAR CATEGORÍA
    // ==========================================

    const manejarSubmit = async (e) => {

        e.preventDefault();

        if (!nombre.trim()) {
            setError("El nombre de la categoría es obligatorio.");
            return;
        }

        try {

            setGuardando(true);
            setError("");

            await crearCategoria({
                Nombre: nombre.trim(),
                Descripcion: descripcion.trim() || null
            });

            navigate("/admin/categorias");

        } catch (error) {

            console.error(error);

            setError(
                error.response?.data?.detail ||
                "No se pudo crear la categoría."
            );

        } finally {

            setGuardando(false);

        }
    };

    // ==========================================
    // RENDERIZADO
    // ==========================================

    return (

        <div className="nueva-categoria">

            <div className="nueva-categoria-encabezado">

                <h1>Nueva categoría</h1>

                <p>
                    Completá los datos para crear una nueva categoría.
                </p>

            </div>

            {error && (
                <p className="error-categoria">
                    {error}
                </p>
            )}

            <form
                className="formulario-categoria"
                onSubmit={manejarSubmit}
            >

                <div className="campo-categoria">

                    <label>Nombre</label>

                    <input
                        type="text"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        placeholder="Ejemplo: Notebooks"
                        maxLength={100}
                    />

                </div>

                <div className="campo-categoria">

                    <label>Descripción</label>

                    <textarea
                        value={descripcion}
                        onChange={(e) => setDescripcion(e.target.value)}
                        placeholder="Descripción de la categoría"
                        rows="4"
                    />

                </div>

                <div className="acciones-categoria">

                    <button
                        type="button"
                        className="btn-cancelar-categoria"
                        onClick={() => navigate("/admin/categorias")}
                    >
                        Cancelar
                    </button>

                    <button
                        type="submit"
                        className="btn-guardar-categoria"
                        disabled={guardando}
                    >
                        {guardando ? "Guardando..." : "Guardar categoría"}
                    </button>

                </div>

            </form>

        </div>
    );
}

export default NuevaCategoria;

