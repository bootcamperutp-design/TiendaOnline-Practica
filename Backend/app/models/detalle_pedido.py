
from sqlalchemy import (
    Column,
    Integer,
    Numeric,
    ForeignKey,
    UniqueConstraint
)

from sqlalchemy.orm import relationship

from app.database import Base


class DetallePedido(Base):

    __tablename__ = "detalle_pedido"

    idDetalle_pedido = Column(
        Integer,
        primary_key=True,
        index=True,
        autoincrement=True
    )

    Pedido_id = Column(
        Integer,
        ForeignKey(
            "pedidos.idPedidos",
            onupdate="CASCADE",
            ondelete="CASCADE"
        ),
        nullable=False
    )

    Producto_id = Column(
        Integer,
        ForeignKey(
            "productos.idProductos",
            onupdate="CASCADE",
            ondelete="RESTRICT"
        ),
        nullable=False
    )

    Cantidad = Column(
        Integer,
        nullable=False
    )

    Precio_unitario = Column(
        Numeric(10, 2),
        nullable=False
    )

    Subtotal = Column(
        Numeric(12, 2),
        nullable=False
    )

    pedido = relationship(
        "Pedido",
        back_populates="detalles"
    )

    producto = relationship(
        "Producto",
        back_populates="detalles"
    )

    __table_args__ = (
        UniqueConstraint(
            "Pedido_id",
            "Producto_id",
            name="uk_pedido_producto"
        ),
    )
