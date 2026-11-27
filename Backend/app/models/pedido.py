
from sqlalchemy import (
    Column,
    Integer,
    String,
    DateTime,
    Numeric,
    ForeignKey,
    text
)

from sqlalchemy.orm import relationship

from app.database import Base


class Pedido(Base):

    __tablename__ = "pedidos"

    idPedidos = Column(
        Integer,
        primary_key=True,
        index=True,
        autoincrement=True
    )

    Usuario_id = Column(
        Integer,
        ForeignKey(
            "usuarios.idUsuarios",
            onupdate="CASCADE",
            ondelete="RESTRICT"
        ),
        nullable=False
    )

    Fecha = Column(
        DateTime,
        nullable=False,
        server_default=text("CURRENT_TIMESTAMP")
    )

    Estado = Column(
        String(45),
        nullable=False,
        server_default=text("'Pendiente'")
    )

    Total = Column(
        Numeric(12, 2),
        nullable=False,
        server_default=text("0.00")
    )

    Direccion = Column(
        String(255),
        nullable=True
    )

    Ciudad = Column(
        String(100),
        nullable=True
    )

    Codigo_Postal = Column(
        String(45),
        nullable=True
    )

    Metodo_pago = Column(
        String(30),
        nullable=True
    )

    usuario = relationship(
        "Usuario",
        back_populates="pedidos"
    )

    detalles = relationship(
        "DetallePedido",
        back_populates="pedido"
    )
