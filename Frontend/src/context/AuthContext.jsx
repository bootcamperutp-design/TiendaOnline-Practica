import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

import {
    iniciarSesion,
    obtenerMiUsuario as consultarMiUsuario,
    cerrarSesion
} from "../api/usuarios";

const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [usuario, setUsuario] = useState(null);
    const [cargando, setCargando] = useState(true);

    // OBTENER LOS DATOS DEL USUARIO AUTENTICADO

    async function obtenerMiUsuario() {

        const datosUsuario = await consultarMiUsuario();

        setUsuario(datosUsuario);

        return datosUsuario;
    }


    // RECUPERAR LA SESION AL CARGAR LA APLICACION

    useEffect(() => {

        async function verificarSesion() {

            try {

                await obtenerMiUsuario();

            } catch (error) {

                setUsuario(null);

            } finally {

                setCargando(false);

            }
        }

        verificarSesion();

    }, []);


    // INICIAR SESION

    async function login(credenciales) {

        // El backend crea la cookie HttpOnly
        await iniciarSesion(credenciales);

        // Consultar los datos del usuario autenticado
        const datosUsuario = await obtenerMiUsuario();

        return datosUsuario;
    }


    // CERRAR SESION

    async function logout() {

        try {

            await cerrarSesion();

        } finally {

            setUsuario(null);

        }
    }


    return (

        <AuthContext.Provider
            value={{
                usuario,
                cargando,
                login,
                logout,
                obtenerMiUsuario
            }}
        >

            {children}

        </AuthContext.Provider>

    );
}


export function useAuth() {
    return useContext(AuthContext);
}

