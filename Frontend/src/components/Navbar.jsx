

import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {

    const { usuario, logout } = useAuth();
    const navigate = useNavigate();

    function manejarCerrarSesion() {
        logout();
        navigate("/");
    }

    return (
        <header className="navbar">

            <Link to="/" className="navbar-logo">
                TiendaOnline
            </Link>

            <nav className="navbar-links">

                <NavLink to="/">Inicio</NavLink>
                <NavLink to="/productos">Productos</NavLink>
                <NavLink to="/carrito">Carrito</NavLink>

                {!usuario ? (

                    <>
                        <NavLink to="/login">
                            Iniciar sesión
                        </NavLink>

                        <NavLink to="/registro">
                            Registrarse
                        </NavLink>
                    </>

                ) : (

                    <>

                        <span>
                            Hola, {usuario.Nombre}
                        </span>

                        {usuario.Rol === "cliente" && (

                            <NavLink to="/cliente/mi-cuenta">
                                Mi cuenta
                            </NavLink>

                        )}

                        {usuario.Rol === "admin" && (

                            <NavLink to="/admin/dashboard">
                                Dashboard
                            </NavLink>

                        )}

                        <button
                            type="button"
                            onClick={manejarCerrarSesion}
                        >
                            Cerrar sesión
                        </button>

                    </>

                )}

            </nav>

        </header>
    );
}

export default Navbar;
