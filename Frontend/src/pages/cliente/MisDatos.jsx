import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import { actualizarMiUsuario } from "../../api/usuarios";

import "./MisDatos.css";

function MisDatos() {

    const { usuario, obtenerMiUsuario } = useAuth();

    // ESTADOS DEL FORMULARIO

    const [formulario, setFormulario] = useState({
        Nombre: "",
        Apellido: "",
        Email: ""
    });

    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");
    const [guardando, setGuardando] = useState(false);


    // CARGAR LOS DATOS DEL USUARIO

    useEffect(() => {

        if (usuario) {
            setFormulario({
                Nombre: usuario.Nombre || "",
                Apellido: usuario.Apellido || "",
                Email: usuario.Email || ""
            });
        }

    }, [usuario]);


    // ACTUALIZAR LOS CAMPOS DEL FORMULARIO

    function manejarCambio(e) {

        const { name, value } = e.target;

        setFormulario({
            ...formulario,
            [name]: value
        });

    }


    // GUARDAR LOS CAMBIOS

    async function manejarEnvio(e) {

        e.preventDefault();

        setMensaje("");
        setError("");

        try {

            setGuardando(true);

            await actualizarMiUsuario(formulario);

            // Actualizar los datos del contexto
            await obtenerMiUsuario();

            setMensaje("Tus datos se actualizaron correctamente.");

        } catch (error) {

            if (error.response?.status === 409) {
                setError("El correo electrónico ya está registrado.");
            } else {
                setError("No se pudieron actualizar los datos. Intentá nuevamente.");
            }

        } finally {

            setGuardando(false);

        }

    }


    return (

        <div className="mis-datos">

            {/* ENCABEZADO */}

            <section className="mis-datos-encabezado">

                <h1>Mis datos personales</h1>

                <p>
                    Desde aquí podés consultar y modificar
                    tu información personal.
                </p>

            </section>


            {/* FORMULARIO */}

            <section className="mis-datos-formulario">

                <form onSubmit={manejarEnvio}>

                    <div className="mis-datos-campo">

                        <label htmlFor="Nombre">
                            Nombre
                        </label>

                        <input
                            type="text"
                            id="Nombre"
                            name="Nombre"
                            value={formulario.Nombre}
                            onChange={manejarCambio}
                            required
                        />

                    </div>


                    <div className="mis-datos-campo">

                        <label htmlFor="Apellido">
                            Apellido
                        </label>

                        <input
                            type="text"
                            id="Apellido"
                            name="Apellido"
                            value={formulario.Apellido}
                            onChange={manejarCambio}
                            required
                        />

                    </div>


                    <div className="mis-datos-campo">

                        <label htmlFor="Email">
                            Correo electrónico
                        </label>

                        <input
                            type="email"
                            id="Email"
                            name="Email"
                            value={formulario.Email}
                            onChange={manejarCambio}
                            required
                        />

                    </div>


                    {/* MENSAJES */}

                    {mensaje && (
                        <p className="mis-datos-mensaje">
                            {mensaje}
                        </p>
                    )}

                    {error && (
                        <p className="mis-datos-error">
                            {error}
                        </p>
                    )}


                    {/* BOTON */}

                    <button
                        type="submit"
                        disabled={guardando}
                    >
                        {guardando ? "Guardando..." : "Guardar cambios"}
                    </button>

                </form>
               
            </section>
                
                <div id="contenedor-boton">
                <Link to="/cliente/mi-cuenta" 
                className="mis-datos-volver"  >
                Volver a Mi cuenta
                </Link>
                </div>
        </div>

    );

}

export default MisDatos;
