from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.categoria import Categoria
from app.models.producto import Producto

from app.schemas.categoria import (
    CategoriaCreate,
    CategoriaResponse
)

from app.dependencies import obtener_administrador
from app.models.usuario import Usuario


router = APIRouter(
    prefix="/categorias",
    tags=["Categorias"]
)


# ============================================================
# GET: LISTAR CATEGORÍAS ACTIVAS
# ============================================================

@router.get(
    "/",
    response_model=list[CategoriaResponse]
)
def obtener_categorias(
    db: Session = Depends(get_db)
):
    categorias = (
        db.query(Categoria)
        .filter(Categoria.Activo == 1)
        .all()
    )

    return categorias



# ============================================================
# GET: LISTAR TODAS LAS CATEGORÍAS (ADMINISTRACIÓN)
# ============================================================

@router.get(
    "/administracion/",
    response_model=list[CategoriaResponse]
)
def obtener_todas_las_categorias(
    administrador: Usuario = Depends(obtener_administrador),
    db: Session = Depends(get_db)
):
    categorias = (
        db.query(Categoria)
        .all()
    )

    return categorias



# ============================================================
# GET: OBTENER UNA CATEGORÍA POR ID
# SOLO ADMINISTRADOR
# ============================================================

@router.get(
    "/{idCategorias}",
    response_model=CategoriaResponse
)
def obtener_categoria(
    idCategorias: int,
    administrador: Usuario = Depends(obtener_administrador),
    db: Session = Depends(get_db)
):

    # BUSCAR CATEGORÍA POR ID

    categoria = (
        db.query(Categoria)
        .filter(
            Categoria.idCategorias == idCategorias
        )
        .first()
    )

    # VERIFICAR SI EXISTE

    if categoria is None:
        raise HTTPException(
            status_code=404,
            detail="La categoría no existe."
        )

    # VERIFICAR SI ESTÁ ACTIVA

    if getattr(categoria, "Activo") == 0:
        raise HTTPException(
            status_code=404,
            detail="La categoría está desactivada."
        )

    return categoria



# ============================================================
# POST: CREAR UNA CATEGORÍA
# ============================================================

@router.post(
    "/",
    response_model=CategoriaResponse,
    status_code=201
)
def crear_categoria(
    categoria: CategoriaCreate,
    administrador: Usuario = Depends(obtener_administrador),
    db: Session = Depends(get_db)
):
    nueva_categoria = Categoria(
        Nombre=categoria.Nombre,
        Descripcion=categoria.Descripcion,
        Activo=1
    )

    db.add(nueva_categoria)
    db.commit()
    db.refresh(nueva_categoria)

    return nueva_categoria


# ============================================================
# PUT: MODIFICAR UNA CATEGORÍA
# ============================================================

@router.put(
    "/{idCategorias}",
    response_model=CategoriaResponse
)
def modificar_categoria(
    idCategorias: int,    
    categoria: CategoriaCreate,
    administrador: Usuario = Depends(obtener_administrador),
    db: Session = Depends(get_db)
):
    categoria_db = (
        db.query(Categoria)
        .filter(
            Categoria.idCategorias == idCategorias,
            Categoria.Activo == 1
        )
        .first()
    )

    if categoria_db is None:
        raise HTTPException(
            status_code=404,
            detail="Categoría no encontrada"
        )

    setattr(categoria_db, "Nombre", categoria.Nombre)
    setattr(categoria_db, "Descripcion", categoria.Descripcion)

    db.commit()
    db.refresh(categoria_db)

    return categoria_db


# ============================================================
# DELETE: DESACTIVAR UNA CATEGORÍA (BAJA LÓGICA)
# ============================================================

@router.delete(
    "/{idCategorias}"
)
def desactivar_categoria(
    idCategorias: int,
    administrador: Usuario = Depends(obtener_administrador),
    db: Session = Depends(get_db)
):
    categoria = (
        db.query(Categoria)
        .filter(
            Categoria.idCategorias == idCategorias,
            Categoria.Activo == 1
        )
        .first()
    )

    if categoria is None:
        raise HTTPException(
            status_code=404,
            detail="Categoría no encontrada"
        )

    # Verificar si existen productos activos en esta categoría
    productos_activos = (
        db.query(Producto)
        .filter(
            Producto.Categoria_id == idCategorias,
            Producto.Activo == 1
        )
        .first()
    )

    if productos_activos is not None:
        raise HTTPException(
            status_code=409,
            detail="No se puede desactivar la categoría porque tiene productos activos asociados"
        )

    # Baja lógica: el registro permanece en MySQL
    setattr(categoria, "Activo", 0)

    db.commit()

    return {
        "mensaje": "Categoría desactivada correctamente"
    }


# ============================================================
# PATCH: REACTIVAR UNA CATEGORÍA
# ============================================================

@router.patch(
    "/{idCategorias}/activar",
    response_model=CategoriaResponse
)
def activar_categoria(
    idCategorias: int,
    administrador: Usuario = Depends(obtener_administrador),
    db: Session = Depends(get_db)
):
    categoria = (
        db.query(Categoria)
        .filter(
            Categoria.idCategorias == idCategorias
        )
        .first()
    )

    if categoria is None:
        raise HTTPException(
            status_code=404,
            detail="Categoría no encontrada"
        )

    setattr(categoria, "Activo", 1)

    db.commit()
    db.refresh(categoria)

    return categoria



