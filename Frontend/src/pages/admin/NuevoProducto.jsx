
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { crearProducto } from "../../api/productos";
import { obtenerCategorias } from "../../api/categorias";

import "./NuevoProducto.css";

function NuevoProducto() {

    const navigate = useNavigate();

    // ==========================================
    // ESTADOS
    // ==========================================

    const [categorias, setCategorias] = useState([]);

    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [precio, setPrecio] = useState("");
    const [stock, setStock] = useState("");
    const [categoriaId, setCategoriaId] = useState("");
    const [imagen, setImagen] = useState(null);
    const [vistaPrevia, setVistaPrevia] = useState("");
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");

    // ==========================================
    // CARGAR CATEGORIAS
    // ==========================================

    useEffect(() => {

        async function cargarCategorias() {

            try {

                const datos = await obtenerCategorias();

                setCategorias(datos);

            } catch (error) {

                console.error(error);
                setError("No se pudieron cargar las categorías.");

            }

        }

        cargarCategorias();

    }, []);


    // GENERAR VISTA PREVIA DE LA IMAGEN

    useEffect(() => {

        if (!imagen) {
            setVistaPrevia("");
            return;
        }

        const url = URL.createObjectURL(imagen);

        setVistaPrevia(url);

        return () => {
            URL.revokeObjectURL(url);
        };

    }, [imagen]);


    // ==========================================
    // SELECCIONAR IMAGEN
    // ==========================================

    function manejarImagen(evento) {

        const archivo = evento.target.files[0];

        if (!archivo) {
            setImagen(null);
            return;
        }

        setImagen(archivo);

    }

    // ==========================================
    // ENVIAR FORMULARIO
    // ==========================================

    async function manejarSubmit(evento) {

        evento.preventDefault();

        setError("");

        if (!nombre.trim()) {
            setError("Ingresá el nombre del producto.");
            return;
        }

        if (!precio || Number(precio) <= 0) {
            setError("Ingresá un precio válido.");
            return;
        }

        if (stock === "" || !Number.isInteger(Number(stock)) || Number(stock) < 0) {
            setError("Ingresá un stock válido.");
            return;
        }

        if (!categoriaId) {
            setError("Seleccioná una categoría.");
            return;
        }

        if (imagen && imagen.size > 5 * 1024 * 1024) {
            setError("La imagen no puede superar los 5 MB.");
            return;
        }

        const extensionesPermitidas = ["jpg", "jpeg", "png", "webp"];

        if (imagen) {

            const extension = imagen.name.split(".").pop().toLowerCase();

            if (!extensionesPermitidas.includes(extension)) {
                setError("Formato de imagen no permitido.");
                return;
            }

        }

        const datos = new FormData();

        datos.append("Nombre", nombre.trim());
        datos.append("Descripcion", descripcion);
        datos.append("Precio", precio);
        datos.append("Stock", stock);
        datos.append("Categoria_id", categoriaId);

        if (imagen) {
            datos.append("imagen", imagen);
        }

        try {

            setCargando(true);

            await crearProducto(datos);

            alert("Producto creado correctamente.");

            navigate("/admin/productos");

        } catch (error) {

            console.error(error);

            setError(
                error.response?.data?.detail ||
                "No se pudo crear el producto."
            );

        } finally {

            setCargando(false);

        }

    }

    // ==========================================
    // RENDERIZADO
    // ==========================================

    return (

        <div className="nuevo-producto">

            <div className="nuevo-producto-encabezado">

                <h1>Nuevo producto</h1>

                <p>
                    Completá los datos para incorporar
                    un producto a la tienda.
                </p>

            </div>

            <form
                className="formulario-producto"
                onSubmit={manejarSubmit}
            >

                <div className="campo-producto">

                    <label>Nombre del producto</label>

                    <input
                        type="text"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        required
                    />

                </div>

                <div className="campo-producto">

                    <label>Descripción</label>

                    <textarea
                        value={descripcion}
                        onChange={(e) => setDescripcion(e.target.value)}
                        rows="4"
                    />

                </div>

                <div className="formulario-producto-fila">

                    <div className="campo-producto">

                        <label>Precio</label>

                        <input
                            type="number"
                            min="0.01"
                            step="0.01"
                            value={precio}
                            onChange={(e) => setPrecio(e.target.value)}
                            required
                        />

                    </div>

                    <div className="campo-producto">

                        <label>Stock</label>

                        <input
                            type="number"
                            min="0"
                            step="1"
                            value={stock}
                            onChange={(e) => setStock(e.target.value)}
                            required
                        />

                    </div>

                </div>

                <div className="campo-producto">

                    <label>Categoría</label>

                    <select
                        value={categoriaId}
                        onChange={(e) => setCategoriaId(e.target.value)}
                        required
                    >

                        <option value="">
                            Seleccionar categoría
                        </option>

                        {categorias.map((categoria) => (

                            <option
                                key={categoria.idCategorias}
                                value={categoria.idCategorias}
                            >
                                {categoria.Nombre}
                            </option>

                        ))}

                    </select>

                </div>

                <div className="campo-producto">

                    <label>Imagen del producto</label>

                    <input
                        type="file"
                        accept=".jpg,.jpeg,.png,.webp"
                        onChange={manejarImagen}
                    />

                    {imagen && (
                        <p>
                            Imagen seleccionada: {imagen.name}
                        </p>
                    )}

                    {vistaPrevia && (
                        <div className="vista-previa-producto">

                            <p>Vista previa:</p>

                            <img
                                src={vistaPrevia}
                                alt="Vista previa del producto"
                            />

                        </div>
                    )}

                </div>


                {error && (

                    <div className="mensaje-error">
                        {error}
                    </div>

                )}

                <div className="acciones-producto">

                    <button
                        type="button"
                        className="btn-cancelar"
                        onClick={() => navigate("/admin/productos")}
                    >
                        Cancelar
                    </button>

                    <button
                        type="submit"
                        className="btn-guardar"
                        disabled={cargando}
                    >
                        {cargando ? "Guardando..." : "Guardar producto"}
                    </button>

                </div>

            </form>

        </div>

    );

}

export default NuevoProducto;
