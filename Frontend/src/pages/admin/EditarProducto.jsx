
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    obtenerProducto,
    modificarProducto
} from "../../api/productos";

import { obtenerUrlImagen } from "../../api/api";
import { obtenerCategorias } from "../../api/categorias";

import "./EditarProducto.css";

function EditarProducto() {

    const navigate = useNavigate();
    const { idProductos } = useParams();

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
    const [imagenActual, setImagenActual] = useState("");
    const [vistaPrevia, setVistaPrevia] = useState("");
    const [cargando, setCargando] = useState(true);
    const [guardando, setGuardando] = useState(false);
    const [error, setError] = useState("");

    // ==========================================
    // CARGAR PRODUCTO Y CATEGORIAS
    // ==========================================

    useEffect(() => {

        async function cargarDatos() {

            try {

                setCargando(true);
                setError("");

                const [producto, datosCategorias] = await Promise.all([
                    obtenerProducto(idProductos),
                    obtenerCategorias()
                ]);

                setNombre(producto.Nombre);
                setDescripcion(producto.Descripcion || "");
                setPrecio(producto.Precio);
                setStock(producto.Stock);
                setCategoriaId(String(producto.Categoria_id));
                setCategorias(datosCategorias);
                setImagenActual(producto.Imagen || "");

            } catch (error) {

                console.error(error);
                setError(
                    error.response?.data?.detail ||
                    "No se pudieron cargar los datos del producto."
                );

            } finally {

                setCargando(false);

            }

        }

        cargarDatos();

    }, [idProductos]);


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

        if (
            stock === "" ||
            !Number.isInteger(Number(stock)) ||
            Number(stock) < 0
        ) {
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

        // Solo enviamos una imagen si se seleccionó otra.
        if (imagen) {
            datos.append("imagen", imagen);
        }

        try {

            setGuardando(true);

            await modificarProducto(idProductos, datos);

            alert("Producto modificado correctamente.");

            navigate("/admin/productos");

        } catch (error) {

            console.error(error);

            setError(
                error.response?.data?.detail ||
                "No se pudo modificar el producto."
            );

        } finally {

            setGuardando(false);

        }

    }

    // ==========================================
    // RENDERIZADO
    // ==========================================

    if (cargando) {
        return <p>Cargando datos del producto...</p>;
    }

    if (error && !nombre) {
        return (
            <div className="editar-producto">
                <p className="mensaje-error">{error}</p>

               <button className="btn-volver-productos"
                onClick={() => navigate("/admin/productos")}
                >
                Volver
                </button>




            </div>
        );
    }

    return (

        <div className="editar-producto">

            <div className="editar-producto-encabezado">

                <h1>Editar producto</h1>

                <p>
                    Modificá los datos del producto seleccionado.
                </p>

            </div>

            <form
                className="formulario-editar-producto"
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

                    <label>Imagen actual del producto</label>

                    {imagenActual ? (

                        <img
                            src={obtenerUrlImagen(imagenActual)}
                            alt={nombre}
                            className="imagen-producto-actual"
                        />

                    ) : (

                        <p>Este producto no tiene una imagen cargada.</p>

                    )}

                    <label>Reemplazar imagen</label>

                    <input
                        type="file"
                        accept=".jpg,.jpeg,.png,.webp"
                        onChange={manejarImagen}
                    />

                    {imagen && (
                        <p>Imagen seleccionada: {imagen.name}</p>
                    )}

                    <small>
                        Si no seleccionás una imagen nueva,
                        se conservará la imagen actual.
                    </small>  

                    {vistaPrevia && (
                        <div className="vista-previa">
                            <p>Vista previa de la nueva imagen:</p>

                            <img
                                src={vistaPrevia}
                                alt="Vista previa del producto"
                                className="imagen-producto-actual"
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
                        disabled={guardando}
                    >
                        {guardando ? "Guardando..." : "Guardar cambios"}
                    </button>

                </div>

            </form>

        </div>

    );

}

export default EditarProducto;
