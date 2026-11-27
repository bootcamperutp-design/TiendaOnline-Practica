import { Link } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import "./MiCuenta.css";

function MiCuenta() {

    const { usuario } = useAuth();

    return (
        <div className="mi-cuenta">

            {/* BIENVENIDA */}

            <section className="mi-cuenta-bienvenida">

                <h1>
                    ¡Hola, {usuario?.Nombre}!
                </h1>

                <p>
                    Bienvenido a tu espacio personal.
                    Desde aquí podés administrar tu cuenta
                    y consultar tus compras.
                </p>

            </section>


            {/* INFORMACION DE LA CUENTA */}

            <section className="mi-cuenta-seccion">

                <h2>Información de mi cuenta</h2>

                <div className="mi-cuenta-datos">

                    <div className="mi-cuenta-dato">
                        <span>Nombre</span>
                        <strong>{usuario?.Nombre}</strong>
                    </div>

                    <div className="mi-cuenta-dato">
                        <span>Apellido</span>
                        <strong>{usuario?.Apellido}</strong>
                    </div>

                    <div className="mi-cuenta-dato">
                        <span>Correo electrónico</span>
                        <strong>{usuario?.Email}</strong>
                    </div>

                </div>
               
            </section>


            {/* ACCESOS RAPIDOS */}

            <section className="mi-cuenta-seccion">

                <h2>¿Qué querés hacer?</h2>

                <div className="mi-cuenta-accesos">

                    <Link
                        to="/cliente/mis-pedidos"
                        className="mi-cuenta-card"
                    >
                        <h3>Mis pedidos</h3>

                        <p>
                            Consultá el historial de tus compras.
                        </p>

                        <span>Ver mis pedidos →</span>
                    </Link>

                    <Link
                        to="/cliente/mis-datos"
                        className="mi-cuenta-card"
                    >
                        <h3>Mis datos</h3>

                        <p>
                            Consultá y actualizá tu información personal.
                        </p>

                        <span>Ver mis datos →</span>
                    </Link>

                </div>

            </section>

        </div>
    );
}

export default MiCuenta;

