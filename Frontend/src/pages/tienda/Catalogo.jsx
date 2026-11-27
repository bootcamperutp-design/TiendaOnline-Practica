
import { useEffect, useState } from "react";

import { obtenerProductos } from "../../api/productos";
import { obtenerCategorias } from "../../api/categorias";
import ProductoCard from "../../components/ProductoCard";

function Catalogo() {
    const [productos, setProductos] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [categoriaSeleccionada, setCategoriaSeleccionada] =
        useState("todas");

    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function cargarCatalogo() {
            try {
                const [datosProductos, datosCategorias] =
                    await Promise.all([
                        obtenerProductos(),
                        obtenerCategorias(),
                    ]);

                setProductos(datosProductos);
                setCategorias(datosCategorias);
            } catch (error) {
                console.error(
                    "Error al cargar el catálogo:",
                    error
                );

                setError(
                    "No se pudieron cargar los productos o las categorías. Intentá nuevamente."
                );
            } finally {
                setCargando(false);
            }
        }

        cargarCatalogo();
    }, []);

    const productosFiltrados =
        categoriaSeleccionada === "todas"
            ? productos
            : productos.filter(
                  (producto) =>
                      producto.Categoria_id ===
                      Number(categoriaSeleccionada)
              );

    if (cargando) {
        return (
            <main>
                <h1>Catálogo</h1>
                <p>Cargando productos...</p>
            </main>
        );
    }

    if (error) {
        return (
            <main>
                <h1>Catálogo</h1>
                <p>{error}</p>
            </main>
        );
    }

    return (
        <main className="catalogo">
            <section className="catalogo-encabezado">
                <h1>Nuestros productos</h1>
                <p>
                    Explorá nuestro catálogo y encontrá lo que necesitás.
                </p>
            </section>

            <section className="catalogo-filtros">
                <label htmlFor="filtro-categorias">
                    Filtrar por categoría:
                </label>

                <select
                    id="filtro-categorias"
                    value={categoriaSeleccionada}
                    onChange={(evento) =>
                        setCategoriaSeleccionada(evento.target.value)
                    }
                >
                    <option value="todas">
                        Todas las categorías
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
            </section>

            {productosFiltrados.length === 0 ? (
                <p>
                    {productos.length === 0
                        ? "No hay productos disponibles."
                        : "No hay productos disponibles en esta categoría."}
                </p>
            ) : (
                <section className="productos-grid">
                    {productosFiltrados.map((producto) => (
                        <ProductoCard
                            key={producto.idProductos}
                            producto={producto}
                        />
                    ))}
                </section>
            )}
        </main>
    );
}

export default Catalogo;
