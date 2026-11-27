
from sqlalchemy import Column, Integer, String, DateTime, text
from sqlalchemy.orm import relationship

from app.database import Base


class Usuario(Base):

    __tablename__ = "usuarios"

    idUsuarios = Column(
        Integer,
        primary_key=True,
        index=True,
        autoincrement=True
    )

    Nombre = Column(
        String(100),
        nullable=False
    )

    Apellido = Column(
        String(100),
        nullable=False
    )

    Email = Column(
        String(145),
        unique=True,
        nullable=False
    )

    Password = Column(
        String(255),
        nullable=False
    )

    Rol = Column(
        String(20),
        nullable=False,
        server_default=text("'cliente'")
    )

    Activo = Column(
        Integer,
        nullable=False,
        server_default=text("1")
    )

    Fecha_Creacion = Column(
        DateTime,
        nullable=False,
        server_default=text("CURRENT_TIMESTAMP")
    )

    pedidos = relationship(
        "Pedido",
        back_populates="usuario"
    )
