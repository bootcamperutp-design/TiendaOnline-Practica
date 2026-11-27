from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database import get_db

from app.models.producto import Producto
from app.models.pedido import Pedido
from app.models.usuario import Usuario
from app.models.categoria import Categoria

from app.dependencies import obtener_administrador


router = APIRouter(
    prefix="/admin",
    tags=["Administración"]
)


@router.get("/estadisticas")
def obtener_estadisticas(
    administrador: Usuario = Depends(obtener_administrador),
    db: Session = Depends(get_db)
):

    # Cantidad de productos activos
    productos_activos = db.query(
        func.count()
    ).select_from(Producto).filter(
        Producto.Activo == 1
    ).scalar()

    # Cantidad de pedidos registrados
    pedidos_registrados = db.query(
        func.count()
    ).select_from(Pedido).scalar()

    # Cantidad de usuarios activos
    usuarios_activos = db.query(
        func.count()
    ).select_from(Usuario).filter(
        Usuario.Activo == 1
    ).scalar()

    # Cantidad de categorías activas
    categorias_activas = db.query(
        func.count()
    ).select_from(Categoria).filter(
        Categoria.Activo == 1
    ).scalar()

    return {
        "productos_activos": productos_activos,
        "pedidos_registrados": pedidos_registrados,
        "usuarios_activos": usuarios_activos,
        "categorias_activas": categorias_activas
    }


