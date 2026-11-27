
from sqlalchemy import Column, Integer, String, text
from sqlalchemy.orm import relationship

from app.database import Base


class Categoria(Base):

    __tablename__ = "categorias"

    idCategorias = Column(
        Integer,
        primary_key=True,
        index=True,
        autoincrement=True
    )

    Nombre = Column(
        String(100),
        unique=True,
        nullable=False
    )

    Descripcion = Column(
        String(255),
        nullable=True
    )

    Activo = Column(
        Integer,
        nullable=False,
        server_default=text("1")
    )

    productos = relationship(
        "Producto",
        back_populates="categoria"
    )

