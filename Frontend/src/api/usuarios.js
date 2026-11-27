import api from "./api";

// Registrar un usuario nuevo
export async function registrarUsuario(usuario) {
    const respuesta = await api.post("/usuarios/", usuario);
    return respuesta.data;
}

// Iniciar sesión
export async function iniciarSesion(credenciales) {
    const respuesta = await api.post("/usuarios/login", credenciales);
    return respuesta.data;
}

// Obtener los datos del usuario autenticado
export async function obtenerMiUsuario() {
    const respuesta = await api.get("/usuarios/me");
    return respuesta.data;
}

// Cerrar sesión
export async function cerrarSesion() {
    const respuesta = await api.post("/usuarios/logout");
    return respuesta.data;
}

// Actualizar los datos del usuario autenticado
export async function actualizarMiUsuario(datos) {
    const respuesta = await api.put("/usuarios/me", datos);
    return respuesta.data;
}

// ==========================================
// ADMINISTRACION DE USUARIOS
// ==========================================

// Obtener todos los usuarios
export async function obtenerTodosLosUsuarios() {
    const respuesta = await api.get("/usuarios/administracion/");
    return respuesta.data;
}

// Activar usuario
export async function activarUsuario(idUsuarios) {
    const respuesta = await api.put(
        `/usuarios/administracion/${idUsuarios}/activar`
    );

    return respuesta.data;
}

// Desactivar usuario
export async function desactivarUsuario(idUsuarios) {
    const respuesta = await api.delete(
        `/usuarios/${idUsuarios}`
    );

    return respuesta.data;
}
