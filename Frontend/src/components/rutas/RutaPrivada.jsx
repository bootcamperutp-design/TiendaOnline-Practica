import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

function RutaPrivada({ rolRequerido }) {

    // Recuperar el usuario y el estado de carga
    const { usuario, cargando } = useAuth();

    // 1. Esperar a que se compruebe la sesión
    if (cargando) {
        return <p>Verificando sesión...</p>;
    }

    // 2. Verificar autenticación
    if (!usuario) {
        return <Navigate to="/login" replace />;
    }

    // 3. Verificar autorización
    if (rolRequerido && usuario.Rol !== rolRequerido) {
        return <Navigate to="/" replace />;
    }

    // 4. Permitir el acceso
    return <Outlet />;
}

export default RutaPrivada;
