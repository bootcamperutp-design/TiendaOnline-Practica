from typing import cast

from fastapi import Depends, HTTPException, Request
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from jwt.exceptions import InvalidTokenError
from sqlalchemy.orm import Session

from app.auth import verificar_access_token
from app.database import get_db
from app.models.usuario import Usuario


# Permite recibir el token desde la cabecera Authorization
bearer_scheme = HTTPBearer(auto_error=False)


def obtener_usuario_actual(
    request: Request,
    credenciales: HTTPAuthorizationCredentials | None = Depends(bearer_scheme),
    db: Session = Depends(get_db)
) -> Usuario:

    # Primero buscar el token en la cookie HttpOnly
    token = request.cookies.get("access_token")

    # Si no existe, buscarlo en la cabecera Authorization
    if not token and credenciales is not None:
        token = credenciales.credentials

    # Verificar que se haya enviado el token
    if not token:
        raise HTTPException(
            status_code=401,
            detail="Falta el token de autenticación",
            headers={"WWW-Authenticate": "Bearer"}
        )

    # Validar el token y extraer los datos
    try:
        datos_token = verificar_access_token(token)

        id_usuario = datos_token.get("sub")

        if not id_usuario:
            raise ValueError("El token no contiene el identificador")

        id_usuario = int(id_usuario)

    except (InvalidTokenError, ValueError, TypeError):
        raise HTTPException(
            status_code=401,
            detail="Token inválido o expirado",
            headers={"WWW-Authenticate": "Bearer"}
        )

    # Buscar al usuario y comprobar que esté activo
    usuario_db = (
        db.query(Usuario)
        .filter(
            Usuario.idUsuarios == id_usuario,
            Usuario.Activo == 1
        )
        .first()
    )

    if usuario_db is None:
        raise HTTPException(
            status_code=401,
            detail="Usuario no válido o desactivado",
            headers={"WWW-Authenticate": "Bearer"}
        )

    return cast(Usuario, usuario_db)



# ============================================================
# VERIFICAR QUE EL USUARIO SEA ADMINISTRADOR
# ============================================================

def obtener_administrador(
    usuario_actual: Usuario = Depends(obtener_usuario_actual)
) -> Usuario:

    if cast(str, usuario_actual.Rol) != "admin":
        raise HTTPException(
            status_code=403,
            detail="No tenés permisos para acceder a esta operación"
        )

    return usuario_actual


