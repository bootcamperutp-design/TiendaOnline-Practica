import api from "./api";

// Obtener estadísticas del administrador
export const obtenerEstadisticas = async () => {

    const respuesta = await api.get("/admin/estadisticas");

    return respuesta.data;
};

