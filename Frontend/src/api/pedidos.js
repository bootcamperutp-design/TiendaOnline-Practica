import api from "./api";

// Crear un pedido nuevo
export async function crearPedido(pedido, token) {
    const respuesta = await api.post("/pedidos/", pedido, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return respuesta.data;
}

// Obtener los pedidos del usuario autenticado
export async function obtenerMisPedidos() {
    const respuesta = await api.get("/pedidos/mis-pedidos");

    return respuesta.data;
}


// Obtener un pedido específico con sus detalles
export async function obtenerPedido(idPedidos) {

    const respuesta = await api.get(`/pedidos/${idPedidos}`);

    return respuesta.data;
}



// Obtener todos los pedidos (administración)
export async function obtenerTodosLosPedidos() {
    const respuesta = await api.get("/pedidos/");
    return respuesta.data;
}


// Obtener un pedido con sus detalles (administración)
export async function obtenerPedidoAdministracion(idPedidos) {

    const respuesta = await api.get(
        `/pedidos/administracion/${idPedidos}`
    );

    return respuesta.data;
}


// Actualizar el estado de un pedido (administración)
export async function actualizarEstadoPedido(idPedidos, Estado) {

    const respuesta = await api.put(
        `/pedidos/administracion/${idPedidos}/estado`,
        { Estado }
    );

    return respuesta.data;
}


