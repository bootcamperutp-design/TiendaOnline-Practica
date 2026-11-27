import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const mensaje = location.state?.mensaje;

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    async function manejarEnvio(evento) {
        evento.preventDefault();

        setError("");
        setCargando(true);

        try {
            await login({
                Email: email,
                Password: password
            });

            navigate("/productos");
        } catch (error) {
            setError(
                error.response?.data?.detail ||
                "No se pudo iniciar sesión. Intentá nuevamente."
            );
        } finally {
            setCargando(false);
        }
    }

    return (
        <main className="login">
            <h1>Iniciar sesión</h1>

            {mensaje && (
                <p role="status">{mensaje}</p>
            )}

            <form onSubmit={manejarEnvio}>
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
                        autoComplete="current-password"
                        required
                    />
                </div>

                {error && (
                    <p role="alert" className="login-error">
                        {error}
                    </p>
                )}

                <button type="submit" disabled={cargando}>
                    {cargando ? "Ingresando..." : "Ingresar"}
                </button>
            </form>

            <p>
                ¿Todavía no tenés una cuenta?{" "}
                <Link to="/registro">Registrate</Link>
            </p>
        </main>
    );
}

export default Login;
