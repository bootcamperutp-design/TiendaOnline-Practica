
from decimal import Decimal
from datetime import datetime

from pydantic import BaseModel, ConfigDict


class ProductoCreate(BaseModel):

    Nombre: str
    Descripcion: str 
    Precio: Decimal
    Stock: int
    Imagen: str 
    Categoria_id: int


class ProductoResponse(BaseModel):

    idProductos: int
    Nombre: str
    Descripcion: str 
    Precio: Decimal
    Stock: int
    Imagen: str 
    Categoria_id: int
    Activo: int
    Fecha_creacion: datetime

    model_config = ConfigDict(from_attributes=True)
