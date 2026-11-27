import axios from "axios";

const API_URL = "http://localhost:8000";

const api = axios.create({
    baseURL: API_URL,
    withCredentials: true
});

export function obtenerUrlImagen(rutaImagen) {
    if (!rutaImagen) {
        return null;
    }

    return `${API_URL}/${rutaImagen.replace(/^\/+/, "")}`;
}

export default api;

