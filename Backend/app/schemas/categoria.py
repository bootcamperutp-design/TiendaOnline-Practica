from pydantic import BaseModel, ConfigDict


class CategoriaCreate(BaseModel):

    Nombre: str
    Descripcion: str | None = None


class CategoriaResponse(BaseModel):

    idCategorias: int
    Nombre: str
    Descripcion: str | None
    Activo: int

    model_config = ConfigDict(from_attributes=True)

