
from datetime import datetime
from pydantic import BaseModel, ConfigDict


class UsuarioCreate(BaseModel):
    Nombre: str
    Apellido: str
    Email: str
    Password: str


class UsuarioResponse(BaseModel):
    idUsuarios: int
    Nombre: str
    Apellido: str
    Email: str
    Rol: str
    Activo: int
    Fecha_Creacion: datetime

    model_config = ConfigDict(from_attributes=True)


class UsuarioLogin(BaseModel):
    Email: str
    Password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"



class UsuarioUpdate(BaseModel):
    Nombre: str
    Apellido: str
    Email: str
