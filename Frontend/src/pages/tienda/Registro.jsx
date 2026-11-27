import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registrarUsuario } from "../../api/usuarios";

function Registro() {
    const navigate = useNavigate();

    const [nombre, setNombre] = useState("");
    const [apellido, setApellido] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    async function manejarEnvio(evento) {
        evento.preventDefault();

        setError("");
        setCargando(true);

        try {
            await registrarUsuario({
                Nombre: nombre,
                Apellido: apellido,
                Email: email,
                Password: password
            });

            navigate("/login", {
                state: {
                    mensaje: "Cuenta creada correctamente. Ya podés iniciar sesión."
                }
            });
        } catch (error) {
            setError(
                error.response?.data?.detail ||
                "No se pudo registrar la cuenta. Intentá nuevamente."
            );
        } finally {
            setCargando(false);
        }
    }

    return (
        <main className="registro">
            <h1>Crear cuenta</h1>

            <form onSubmit={manejarEnvio}>
                <div>
                    <label htmlFor="nombre">Nombre</label>
                    <input
                        id="nombre"
                        type="text"
                        value={nombre}
                        onChange={(evento) => setNombre(evento.target.value)}
                        autoComplete="given-name"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="apellido">Apellido</label>
                    <input
                        id="apellido"
                        type="text"
                        value={apellido}
                        onChange={(evento) => setApellido(evento.target.value)}
                        autoComplete="family-name"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(evento) => setEmail(evento.target.value)}
                        autoComplete="email"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="password">Contraseña</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(evento) => setPassword(evento.target.value)}
                        autoComplete="new-password"
                        required
                    />
                </div>

                {error && (
                    <p role="alert" className="registro-error">
                        {error}
                    </p>
                )}

                <button type="submit" disabled={cargando}>
                    {cargando ? "Registrando..." : "Crear cuenta"}
                </button>
            </form>

            <p>
                ¿Ya tenés una cuenta?{" "}
                <Link to="/login">Iniciá sesión</Link>
            </p>
        </main>
    );
}

export default Registro;

