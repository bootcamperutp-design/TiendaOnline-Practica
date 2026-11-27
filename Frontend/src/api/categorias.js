import api from "./api";

// Obtener categorías activas
export async function obtenerCategorias() {
    const respuesta = await api.get("/categorias/");
    return respuesta.data;
}

// Obtener todas las categorías (administración)
export async function obtenerTodasLasCategorias() {
    const respuesta = await api.get("/categorias/administracion/");
    return respuesta.data;
}

// Obtener una categoría por ID
export async function obtenerCategoria(idCategorias) {
    const respuesta = await api.get(
        `/categorias/${idCategorias}`
    );

    return respuesta.data;
}


// Crear categoría
export async function crearCategoria(categoria) {
    const respuesta = await api.post("/categorias/", categoria);
    return respuesta.data;
}

// Modificar categoría
export async function modificarCategoria(idCategorias, categoria) {
    const respuesta = await api.put(
        `/categorias/${idCategorias}`,
        categoria
    );
    return respuesta.data;
}

// Desactivar categoría
export async function desactivarCategoria(idCategorias) {
    const respuesta = await api.delete(`/categorias/${idCategorias}`);
    return respuesta.data;
}

// Activar categoría
export async function activarCategoria(idCategorias) {
    const respuesta = await api.patch(
        `/categorias/${idCategorias}/activar`
    );
    return respuesta.data;
}

