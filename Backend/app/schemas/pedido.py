from datetime import datetime
from decimal import Decimal

from pydantic import BaseModel, ConfigDict, Field
from typing import Literal

# ============================================================
# DATOS DE CADA PRODUCTO ENVIADOS POR EL FRONTEND
# ============================================================

class DetallePedidoCreate(BaseModel):

    idProducto: int
    cantidad: int = Field(gt=0)


# ============================================================
# DATOS PARA CREAR UN PEDIDO
# ============================================================

class PedidoCreate(BaseModel):

    detalles: list[DetallePedidoCreate] = Field(min_length=1)

    Direccion: str | None = None
    Ciudad: str | None = None
    Codigo_Postal: str | None = None
    Metodo_pago: str | None = None


# ============================================================
# DATOS DEL CLIENTE DENTRO DEL PEDIDO
# ============================================================

class UsuarioPedidoResponse(BaseModel):

    Nombre: str
    Apellido: str

    model_config = ConfigDict(from_attributes=True)


# ============================================================
# RESPUESTA BÁSICA DEL PEDIDO
# ============================================================

class PedidoResponse(BaseModel):

    idPedidos: int
    Usuario_id: int
    Fecha: datetime
    Estado: str
    Total: Decimal

    Direccion: str | None
    Ciudad: str | None
    Codigo_Postal: str | None
    Metodo_pago: str | None

    model_config = ConfigDict(from_attributes=True)


# ============================================================
# RESPUESTA DEL PEDIDO PARA ADMINISTRACIÓN
# ============================================================

class PedidoAdminResponse(PedidoResponse):

    usuario: UsuarioPedidoResponse



# ============================================================
# DATOS DEL PRODUCTO DENTRO DEL DETALLE DEL PEDIDO
# ============================================================

class ProductoPedidoResponse(BaseModel):

    Nombre: str

    model_config = ConfigDict(from_attributes=True)


# ============================================================
# RESPUESTA DE UN DETALLE DEL PEDIDO
# ============================================================

class DetallePedidoResponse(BaseModel):

    idDetalle_pedido: int
    Pedido_id: int
    Producto_id: int

    Cantidad: int
    Precio_unitario: Decimal
    Subtotal: Decimal

    producto: ProductoPedidoResponse

    model_config = ConfigDict(from_attributes=True)


# ============================================================
# RESPUESTA COMPLETA DEL PEDIDO
# ============================================================

class PedidoDetalleResponse(PedidoResponse):

    detalles: list[DetallePedidoResponse]


class PedidoAdminDetalleResponse(PedidoDetalleResponse):
    usuario: UsuarioPedidoResponse


# ============================================================
# DATOS PARA ACTUALIZAR EL ESTADO DEL PEDIDO
# ============================================================

class PedidoEstadoUpdate(BaseModel):

    Estado: Literal[
        "Pendiente",
        "Pagado",
        "Confirmado",
        "En preparación",
        "Enviado",
        "Entregado",
        "Cancelado"
    ]


