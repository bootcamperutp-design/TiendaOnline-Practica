
from decimal import Decimal

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from app.database import get_db

from app.dependencies import (
    obtener_usuario_actual,
    obtener_administrador
)

from app.models.usuario import Usuario
from app.models.pedido import Pedido
from app.models.detalle_pedido import DetallePedido
from app.models.producto import Producto

from app.schemas.pedido import (
    PedidoCreate,
    PedidoResponse,
    PedidoDetalleResponse,
    PedidoAdminResponse,
    PedidoAdminDetalleResponse,
    PedidoEstadoUpdate


)


router = APIRouter(
    prefix="/pedidos",
    tags=["Pedidos"]
)



@router.get(
    "/",
    response_model=list[PedidoAdminResponse]
)
def obtener_pedidos(
    administrador: Usuario = Depends(obtener_administrador),
    db: Session = Depends(get_db)
):
    pedidos = (
        db.query(Pedido)
        .order_by(Pedido.Fecha.desc())
        .all()
    )

    return pedidos


# ============================================================
# GET: OBTENER LOS PEDIDOS DEL USUARIO AUTENTICADO
# ============================================================

@router.get(
    "/mis-pedidos",
    response_model=list[PedidoResponse]
)
def obtener_mis_pedidos(
    usuario_actual: Usuario = Depends(obtener_usuario_actual),
    db: Session = Depends(get_db)
):
    pedidos = (
        db.query(Pedido)
        .filter(
            Pedido.Usuario_id == usuario_actual.idUsuarios
        )
        .order_by(Pedido.Fecha.desc())
        .all()
    )

    return pedidos



# ============================================================
# GET: OBTENER UN PEDIDO CON SUS DETALLES
# ============================================================

@router.get(
    "/{idPedidos}",
    response_model=PedidoDetalleResponse
)
def obtener_pedido(
    idPedidos: int,
    usuario_actual: Usuario = Depends(obtener_usuario_actual),
    db: Session = Depends(get_db)
):

    pedido = (
        db.query(Pedido)
        .filter(
            Pedido.idPedidos == idPedidos,
            Pedido.Usuario_id == usuario_actual.idUsuarios
        )
        .first()
    )

    if pedido is None:
        raise HTTPException(
            status_code=404,
            detail="Pedido no encontrado"
        )

    return pedido






# ============================================================
# POST: CREAR UN PEDIDO
# ============================================================

@router.post(
    "/",
    response_model=PedidoDetalleResponse,
    status_code=201
)
def crear_pedido(
    pedido: PedidoCreate,
    usuario_actual: Usuario = Depends(obtener_usuario_actual),
    db: Session = Depends(get_db)
):

    # 1. Verificar que el pedido tenga al menos un detalle
    if not pedido.detalles:
        raise HTTPException(
            status_code=400,
            detail="El pedido debe contener al menos un producto"
        )

    # 2. Validar que las cantidades sean positivas
    for detalle in pedido.detalles:
        if detalle.cantidad <= 0:
            raise HTTPException(
                status_code=400,
                detail="Las cantidades deben ser mayores que cero"
            )

    # 3. Evitar que el mismo producto aparezca dos veces
    ids_productos = [
        detalle.idProducto
        for detalle in pedido.detalles
    ]

    if len(ids_productos) != len(set(ids_productos)):
        raise HTTPException(
            status_code=400,
            detail="Un producto no puede repetirse en el mismo pedido"
        )

    try:

        # 4. Crear el pedido asociado al usuario autenticado
        nuevo_pedido = Pedido(
            Usuario_id=usuario_actual.idUsuarios,
            Estado="Pendiente",
            Total=Decimal("0.00"),
            Direccion=pedido.Direccion,
            Ciudad=pedido.Ciudad,
            Codigo_Postal=pedido.Codigo_Postal,
            Metodo_pago=pedido.Metodo_pago
        )

        db.add(nuevo_pedido)

        # Insertar el pedido sin confirmar la transacción
        # para obtener su identificador.
        db.flush()

        total = Decimal("0.00")

        # 5. Procesar cada producto solicitado
        for detalle in pedido.detalles:

            # Buscar y bloquear la fila del producto
            # durante la transacción.
            producto = (
                db.query(Producto)
                .filter(
                    Producto.idProductos == detalle.idProducto
                )
                .with_for_update()
                .first()
            )

            if producto is None:
                raise HTTPException(
                    status_code=404,
                    detail=(
                        f"Producto {detalle.idProducto} "
                        "no encontrado"
                    )
                )

            # 6. Obtener los valores de la instancia
            activo = getattr(producto, "Activo")
            stock_actual = getattr(producto, "Stock")
            precio = getattr(producto, "Precio")

            # 7. Comprobar que el producto esté activo
            if activo != 1:
                raise HTTPException(
                    status_code=400,
                    detail=(
                        f"El producto {detalle.idProducto} "
                        "está inactivo"
                    )
                )

            # 8. Comprobar que haya stock suficiente
            if stock_actual < detalle.cantidad:
                raise HTTPException(
                    status_code=409,
                    detail=(
                        f"Stock insuficiente para el producto "
                        f"{detalle.idProducto}"
                    )
                )

            # 9. Obtener el precio real desde la base de datos
            precio_unitario = Decimal(str(precio))

            # 10. Calcular el subtotal
            subtotal = precio_unitario * detalle.cantidad

            # 11. Acumular el total del pedido
            total += subtotal

            # 12. Crear el detalle del pedido
            nuevo_detalle = DetallePedido(
                Pedido_id=nuevo_pedido.idPedidos,
                Producto_id=producto.idProductos,
                Cantidad=detalle.cantidad,
                Precio_unitario=precio_unitario,
                Subtotal=subtotal
            )

            db.add(nuevo_detalle)

            # 13. Descontar el stock del producto
            setattr(
                producto,
                "Stock",
                stock_actual - detalle.cantidad
            )

        # 14. Guardar el total calculado por el backend
        setattr(
            nuevo_pedido,
            "Total",
            total
        )

        # 15. Confirmar pedido, detalles y stock
        # en una única transacción.
        db.commit()

        # 16. Actualizar el objeto con los valores guardados
        db.refresh(nuevo_pedido)

        return nuevo_pedido

    except HTTPException:
        db.rollback()
        raise

    except IntegrityError:
        db.rollback()

        raise HTTPException(
            status_code=409,
            detail=(
                "No se pudo guardar el pedido. "
                "Verificá las relaciones y los datos enviados."
            )
        )

    except Exception:
        db.rollback()
        raise



# ============================================================
# GET: OBTENER UN PEDIDO CON SUS DETALLES (ADMINISTRACIÓN)
# ============================================================

@router.get(
    "/administracion/{idPedidos}",
    response_model=PedidoAdminDetalleResponse
)
def obtener_pedido_administracion(
    idPedidos: int,
    administrador: Usuario = Depends(obtener_administrador),
    db: Session = Depends(get_db)
):

    pedido = (
        db.query(Pedido)
        .filter(
            Pedido.idPedidos == idPedidos
        )
        .first()
    )

    if pedido is None:
        raise HTTPException(
            status_code=404,
            detail="Pedido no encontrado"
        )

    return pedido



# ============================================================
# PUT: ACTUALIZAR EL ESTADO DE UN PEDIDO (ADMINISTRACIÓN)
# ============================================================

@router.put(
    "/administracion/{idPedidos}/estado",
    response_model=PedidoResponse
)
def actualizar_estado_pedido(
    idPedidos: int,
    datos: PedidoEstadoUpdate,
    administrador: Usuario = Depends(obtener_administrador),
    db: Session = Depends(get_db)
):

    # 1. Buscar el pedido
    pedido = (
        db.query(Pedido)
        .filter(
            Pedido.idPedidos == idPedidos
        )
        .first()
    )

    # 2. Verificar que exista
    if pedido is None:
        raise HTTPException(
            status_code=404,
            detail="Pedido no encontrado"
        )

    # 3. Actualizar el estado
    setattr( pedido, "Estado", datos.Estado )

    # 4. Guardar los cambios
    db.commit()

    # 5. Actualizar los datos del pedido
    db.refresh(pedido)

    return pedido
