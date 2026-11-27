import {
    NavLink,
    Outlet,
    useNavigate,
    useLocation
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import "./ClienteLayout.css";

function ClienteLayout() {

    const { usuario, logout } = useAuth();

    const navigate = useNavigate();
    const location = useLocation();

    // TITULO SEGUN LA PAGINA ACTUAL

    let titulo = "Mi cuenta";

    if (location.pathname === "/cliente/mis-datos") {
        titulo = "Mis datos";
    }

    if (location.pathname === "/cliente/mis-pedidos") {
        titulo = "Mis pedidos";
    }

    function cerrarSesion() {
        logout();
        navigate("/login");
    }

    return (
        <div className="cliente-layout">

            {/* MENU LATERAL */}

            <aside className="cliente-sidebar">

                <div className="cliente-logo">
                    <h2>TiendaOnline</h2>
                    <span>Mi cuenta</span>
                </div>

                <nav className="cliente-nav">

                    <NavLink to="/cliente/mi-cuenta">
                        Mi cuenta
                    </NavLink>

                    <NavLink to="/cliente/mis-datos">
                        Mis datos
                    </NavLink>

                    <NavLink to="/cliente/mis-pedidos">
                        Mis pedidos
                    </NavLink>

                </nav>

                <button
                    className="cliente-logout"
                    onClick={cerrarSesion}
                >
                    Cerrar sesión
                </button>

            </aside>

            {/* CONTENIDO PRINCIPAL */}

            <div className="cliente-main">

                <header className="cliente-header">

                    <h3>{titulo}</h3>

                    <div className="cliente-user">
                        {usuario?.Nombre} {usuario?.Apellido}
                    </div>

                </header>

                <main className="cliente-content">

                    <Outlet />

                </main>

            </div>

        </div>
    );
}

export default ClienteLayout;
