from typing import cast

from fastapi import APIRouter, Depends, HTTPException,Response
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from pwdlib import PasswordHash

from app.database import get_db
from app.models.usuario import Usuario
from app.schemas.usuario import (
    UsuarioCreate,
    UsuarioUpdate,
    UsuarioResponse,
    UsuarioLogin,   
)
from app.auth import crear_access_token, ACCESS_TOKEN_EXPIRE_MINUTES
from app.dependencies import (
    obtener_usuario_actual,
    obtener_administrador
)


router = APIRouter(
    prefix="/usuarios",
    tags=["Usuarios"]
)


# Herramienta para generar y verificar hashes de contraseñas
password_hash = PasswordHash.recommended()


# ============================================================
# GET: LISTAR USUARIOS ACTIVOS
# ============================================================

@router.get(
    "/",
    response_model=list[UsuarioResponse]
)
def obtener_usuarios(
    administrador: Usuario = Depends(obtener_administrador),
    db: Session = Depends(get_db)

):
    usuarios = (
        db.query(Usuario)
        .filter(Usuario.Activo == 1)
        .all()
    )

    return usuarios



# ==========================================
# OBTENER TODOS LOS USUARIOS (ADMINISTRACION)
# ==========================================

@router.get(
    "/administracion/",
    response_model=list[UsuarioResponse]
)
def obtener_todos_los_usuarios(
    db: Session = Depends(get_db),
    admin: Usuario = Depends(obtener_administrador)
):

    usuarios = db.query(Usuario).order_by(
        Usuario.idUsuarios
    ).all()

    return usuarios




# ============================================================
# GET: OBTENER LOS DATOS DEL USUARIO AUTENTICADO
# ============================================================

@router.get(
    "/me",
    response_model=UsuarioResponse
)
def obtener_mi_usuario(
    usuario_actual: Usuario = Depends(obtener_usuario_actual)
):
    return usuario_actual


# ============================================================
# PUT: ACTUALIZAR LOS DATOS DEL USUARIO AUTENTICADO
# ============================================================

@router.put(
    "/me",
    response_model=UsuarioResponse
)
def actualizar_mi_usuario(
    usuario: UsuarioUpdate,
    usuario_actual: Usuario = Depends(obtener_usuario_actual),
    db: Session = Depends(get_db)
):
    # Verificar si el email pertenece a otro usuario
    usuario_existente = (
        db.query(Usuario)
        .filter(
            Usuario.Email == usuario.Email,
            Usuario.idUsuarios != usuario_actual.idUsuarios
        )
        .first()
    )

    if usuario_existente is not None:
        raise HTTPException(
            status_code=409,
            detail="El email ya está registrado por otro usuario"
        )

   # Actualizar los datos personales
    setattr(usuario_actual, "Nombre", usuario.Nombre)
    setattr(usuario_actual, "Apellido", usuario.Apellido)
    setattr(usuario_actual, "Email", usuario.Email)

    try:
        db.commit()
        db.refresh(usuario_actual)

    except IntegrityError:
        db.rollback()

        raise HTTPException(
            status_code=409,
            detail="No se pudieron actualizar los datos del usuario"
        )

    return usuario_actual


# ============================================================
# GET: OBTENER UN USUARIO POR ID
# ============================================================

@router.get(
    "/{idUsuarios}",
    response_model=UsuarioResponse
)
def obtener_usuario(
    idUsuarios: int,
    administrador: Usuario = Depends(obtener_administrador),
    db: Session = Depends(get_db)
):
    usuario_db = (
        db.query(Usuario)
        .filter(
            Usuario.idUsuarios == idUsuarios,
            Usuario.Activo == 1
        )
        .first()
    )

    if usuario_db is None:
        raise HTTPException(
            status_code=404,
            detail="Usuario no encontrado"
        )

    return usuario_db


# ============================================================
# POST: REGISTRAR UN NUEVO USUARIO
# ============================================================

@router.post(
    "/",
    response_model=UsuarioResponse,
    status_code=201
)
def crear_usuario(
    usuario: UsuarioCreate,
    db: Session = Depends(get_db)
):
    # Verificar si el email ya está registrado
    usuario_existente = (
        db.query(Usuario)
        .filter(Usuario.Email == usuario.Email)
        .first()
    )

    if usuario_existente is not None:
        raise HTTPException(
            status_code=409,
            detail="El email ya está registrado"
        )

    # Crear el objeto Usuario
    nuevo_usuario = Usuario(
        Nombre=usuario.Nombre,
        Apellido=usuario.Apellido,
        Email=usuario.Email,
        Password=password_hash.hash(usuario.Password),
        Rol="cliente",
        Activo=1
    )

    try:
        db.add(nuevo_usuario)
        db.commit()
        db.refresh(nuevo_usuario)

    except IntegrityError:
        db.rollback()

        raise HTTPException(
            status_code=409,
            detail=(
                "No se pudo registrar el usuario. "
                "Verificá que el email no esté registrado."
            )
        )

    return nuevo_usuario


# ============================================================
# POST: INICIAR SESIÓN
# ============================================================

@router.post("/login")
def login(
    datos: UsuarioLogin,
    response: Response,
    db: Session = Depends(get_db)
):
    # Buscar al usuario por su email
    usuario_db = (
        db.query(Usuario)
        .filter(Usuario.Email == datos.Email)
        .first()
    )

    if usuario_db is None:
        raise HTTPException(
            status_code=401,
            detail="Correo electrónico o contraseña incorrectos"
        )

    # Obtener el hash almacenado
    hash_guardado = cast(str, usuario_db.Password)

    # Verificar la contraseña
    if not password_hash.verify(
        datos.Password,
        hash_guardado
    ):
        raise HTTPException(
            status_code=401,
            detail="Correo electrónico o contraseña incorrectos"
        )

    # Verificar que la cuenta esté activa
    activo = cast(int, usuario_db.Activo)

    if activo != 1:
        raise HTTPException(
            status_code=403,
            detail="El usuario está desactivado"
        )

    # Crear el token JWT
    access_token = crear_access_token({
        "sub": str(usuario_db.idUsuarios),
        "rol": cast(str, usuario_db.Rol)
    })

    # Guardar el token en una cookie HttpOnly
    response.set_cookie(
        key="access_token",
        value=access_token,
        httponly=True,
        secure=False,  # False para desarrollo local con HTTP
        samesite="lax",
        max_age=ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        path="/"
    )

    return {
        "mensaje": "Inicio de sesión exitoso"
    }


# ============================================================
# POST: CERRAR SESIÓN
# ============================================================

@router.post("/logout")
def logout(response: Response):

    # Eliminar la cookie de autenticación
    response.delete_cookie(
        key="access_token",
        httponly=True,
        secure=False,
        samesite="lax",
        path="/"
    )

    return {
        "mensaje": "Sesión cerrada correctamente"
    }


# ==========================================
# ACTIVAR USUARIO (ADMINISTRACION)
# ==========================================

@router.put("/administracion/{idUsuarios}/activar")
def activar_usuario(
    idUsuarios: int,
    db: Session = Depends(get_db),
    administrador: Usuario = Depends(obtener_administrador)
):

    usuario_db = db.query(Usuario).filter(
        Usuario.idUsuarios == idUsuarios
    ).first()

    if usuario_db is None:
        raise HTTPException(
            status_code=404,
            detail="Usuario no encontrado"
        )

    
    if getattr(usuario_db, "Activo") == 1:
        raise HTTPException(
            status_code=400,
            detail="El usuario ya se encuentra activo"
        )

    setattr(usuario_db, "Activo", 1)

    db.commit()
    db.refresh(usuario_db)

    return {
        "mensaje": "Usuario activado correctamente",
        "usuario": usuario_db
    }





# ============================================================
# PUT: ACTUALIZAR UN USUARIO POR ID
# ============================================================

@router.put(
    "/{idUsuarios}",
    response_model=UsuarioResponse
)
def actualizar_usuario(
    idUsuarios: int,
    usuario: UsuarioCreate,
    administrador: Usuario = Depends(obtener_administrador),
    db: Session = Depends(get_db)
):
    # Buscar el usuario activo
    usuario_db = (
        db.query(Usuario)
        .filter(
            Usuario.idUsuarios == idUsuarios,
            Usuario.Activo == 1
        )
        .first()
    )

    if usuario_db is None:
        raise HTTPException(
            status_code=404,
            detail="Usuario no encontrado"
        )

    # Verificar que el email no pertenezca a otro usuario
    usuario_existente = (
        db.query(Usuario)
        .filter(
            Usuario.Email == usuario.Email,
            Usuario.idUsuarios != idUsuarios
        )
        .first()
    )

    if usuario_existente is not None:
        raise HTTPException(
            status_code=409,
            detail="El email ya está registrado por otro usuario"
        )

    # Actualizar los campos
    setattr(usuario_db, "Nombre", usuario.Nombre)
    setattr(usuario_db, "Apellido", usuario.Apellido)
    setattr(usuario_db, "Email", usuario.Email)

    # Guardar la contraseña como hash
    setattr(
        usuario_db,
        "Password",
        password_hash.hash(usuario.Password)
    )

    try:
        db.commit()
        db.refresh(usuario_db)

    except IntegrityError:
        db.rollback()

        raise HTTPException(
            status_code=409,
            detail=(
                "No se pudo actualizar el usuario. "
                "Verificá los datos."
            )
        )

    return usuario_db




# ============================================================
# DELETE: DESACTIVAR UN USUARIO (BAJA LÓGICA)
# ============================================================

@router.delete(
    "/{idUsuarios}"
)
def desactivar_usuario(
    idUsuarios: int,
    administrador: Usuario = Depends(obtener_administrador),
    db: Session = Depends(get_db)
):

    # Evitar que el administrador desactive su propia cuenta    
    if getattr(administrador, "idUsuarios") == idUsuarios:
        raise HTTPException(
            status_code=400,
            detail="No puede desactivar su propia cuenta"
        )

    # Buscar el usuario activo
    usuario_db = (
        db.query(Usuario)
        .filter(
            Usuario.idUsuarios == idUsuarios,
            Usuario.Activo == 1
        )
        .first()
    )

    if usuario_db is None:
        raise HTTPException(
            status_code=404,
            detail="Usuario no encontrado o ya desactivado"
        )

    # Baja lógica
    setattr(usuario_db, "Activo", 0)

    db.commit()

    return {
        "mensaje": "Usuario desactivado correctamente"
    }



