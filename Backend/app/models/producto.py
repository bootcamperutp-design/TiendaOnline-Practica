
from sqlalchemy import (
    Column,
    Integer,
    String,
    Numeric,
    DateTime,
    ForeignKey,
    text
)

from sqlalchemy.orm import relationship

from app.database import Base


class Producto(Base):

    __tablename__ = "productos"

    idProductos = Column(
        Integer,
        primary_key=True,
        index=True,
        autoincrement=True
    )

    Nombre = Column(
        String(145),
        nullable=False
    )

    Descripcion = Column(
        String(400),
        nullable=False
    )

    Precio = Column(
        Numeric(10, 2),
        nullable=False
    )

    Stock = Column(
        Integer,
        nullable=False,
        server_default=text("0")
    )

    Imagen = Column(
        String(200),
        nullable=False
    )

    Categoria_id = Column(
        Integer,
        ForeignKey(
            "categorias.idCategorias",
            onupdate="CASCADE",
            ondelete="RESTRICT"
        ),
        nullable=False
    )

    Activo = Column(
        Integer,
        nullable=False,
        server_default=text("1")
    )

    Fecha_creacion = Column(
        DateTime,
        nullable=False,
        server_default=text("CURRENT_TIMESTAMP")
    )

    categoria = relationship(
        "Categoria",
        back_populates="productos"
    )

    detalles = relationship(
        "DetallePedido",
        back_populates="producto"
    )
