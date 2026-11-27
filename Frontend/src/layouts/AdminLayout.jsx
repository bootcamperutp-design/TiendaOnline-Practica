import { NavLink, Outlet, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import "./AdminLayout.css";

function AdminLayout() {

    const { usuario, logout } = useAuth();

    const navigate = useNavigate();

    function cerrarSesion() {
        logout();
        navigate("/login");
    }

    return (
        <div className="admin-layout">

            {/* MENU LATERAL */}

            <aside className="admin-sidebar">

                <div className="admin-logo">
                    <h2>TiendaOnline</h2>
                    <span>Administración</span>
                </div>

                <nav className="admin-nav">

                    <NavLink to="/admin/dashboard">
                        Dashboard
                    </NavLink>

                    <NavLink to="/admin/productos">
                        Productos
                    </NavLink>

                    <NavLink to="/admin/categorias">
                        Categorías
                    </NavLink>

                    <NavLink to="/admin/pedidos">
                        Pedidos
                    </NavLink>

                    <NavLink to="/admin/usuarios">
                        Usuarios
                    </NavLink>

                </nav>

                <button
                    className="admin-logout"
                    onClick={cerrarSesion}
                >
                    Cerrar sesión
                </button>

            </aside>


            {/* CONTENIDO PRINCIPAL */}

            <div className="admin-main">

                <header className="admin-header">

                    <h3>Panel de administración</h3>

                    <div className="admin-user">
                        {usuario?.Nombre} {usuario?.Apellido}
                    </div>

                </header>


                <main className="admin-content">

                    <Outlet />

                </main>

            </div>

        </div>
    );
}

export default AdminLayout;
