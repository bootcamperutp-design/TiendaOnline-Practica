
import api from "./api";

// ==========================================
// LISTAR PRODUCTOS ACTIVOS (TIENDA)
// ==========================================

export const obtenerProductos = async () => {
    const respuesta = await api.get("/productos/");
    return respuesta.data;
};


// ==========================================
// LISTAR TODOS LOS PRODUCTOS (ADMIN)
// ==========================================

export const obtenerTodosLosProductos = async () => {
    const respuesta = await api.get("/productos/administracion/");
    return respuesta.data;
};


// ==========================================
// OBTENER UN PRODUCTO POR ID
// ==========================================

export const obtenerProducto = async (idProductos) => {
    const respuesta = await api.get(`/productos/${idProductos}`);
    return respuesta.data;
};


// ==========================================
// CREAR UN PRODUCTO
// ==========================================

export const crearProducto = async (producto) => {
    const respuesta = await api.post("/productos/", producto);
    return respuesta.data;
};


// ==========================================
// MODIFICAR UN PRODUCTO
// ==========================================

export const modificarProducto = async (idProductos, producto) => {
    const respuesta = await api.put(
        `/productos/${idProductos}`,
        producto
    );

    return respuesta.data;
};


// ==========================================
// DESACTIVAR UN PRODUCTO
// ==========================================

export const desactivarProducto = async (idProductos) => {
    const respuesta = await api.delete(`/productos/${idProductos}`);
    return respuesta.data;
};


// ==========================================
// REACTIVAR UN PRODUCTO
// ==========================================

export const activarProducto = async (idProductos) => {
    const respuesta = await api.patch(
        `/productos/${idProductos}/activar`
    );

    return respuesta.data;
};
