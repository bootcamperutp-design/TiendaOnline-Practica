
from pathlib import Path
from uuid import uuid4
from decimal import Decimal

from fastapi import (
    APIRouter,
    Depends,
    File,
    Form,
    HTTPException,
    UploadFile
)
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.producto import Producto
from app.schemas.producto import ProductoResponse

from app.dependencies import obtener_administrador
from app.models.usuario import Usuario

router = APIRouter(
    prefix="/productos",
    tags=["Productos"]
)


# ==========================================
# CONFIGURACIÓN DE IMÁGENES
# ==========================================

PRODUCTOS_DIR = (
    Path(__file__).resolve().parents[2]
    / "uploads"
    / "productos"
)

PRODUCTOS_DIR.mkdir(parents=True, exist_ok=True)

TAMANO_MAXIMO = 5 * 1024 * 1024

FORMATOS_PERMITIDOS = {
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp"
}


# ==========================================
# GUARDAR IMAGEN
# ==========================================

async def guardar_imagen(imagen: UploadFile) -> str:

    extension = Path(imagen.filename or "").suffix.lower()

    tipo_esperado = FORMATOS_PERMITIDOS.get(extension)

    if tipo_esperado is None:
        raise HTTPException(
            status_code=400,
            detail="Formato no permitido. Usá JPG, PNG o WEBP."
        )

    if imagen.content_type != tipo_esperado:
        raise HTTPException(
            status_code=400,
            detail="El tipo de archivo no coincide con su extensión."
        )

    contenido = await imagen.read(TAMANO_MAXIMO + 1)

    if len(contenido) > TAMANO_MAXIMO:
        raise HTTPException(
            status_code=400,
            detail="La imagen no puede superar los 5 MB."
        )

    nombre_archivo = f"{uuid4().hex}{extension}"

    ruta_archivo = PRODUCTOS_DIR / nombre_archivo

    ruta_archivo.write_bytes(contenido)

    return f"uploads/productos/{nombre_archivo}"


# ==========================================
# LISTAR PRODUCTOS ACTIVOS
# ==========================================

@router.get("/", response_model=list[ProductoResponse])
def obtener_productos(
    db: Session = Depends(get_db)
):

    productos = db.query(Producto).filter(
        Producto.Activo == 1
    ).all()

    return productos




# ==========================================
# LISTAR TODOS LOS PRODUCTOS (ADMINISTRADOR)
# ==========================================

@router.get(
    "/administracion/",
    response_model=list[ProductoResponse]
)
def obtener_todos_los_productos(
    administrador: Usuario = Depends(obtener_administrador),
    db: Session = Depends(get_db)
):

    productos = db.query(Producto).all()

    return productos




# ==========================================
# CREAR PRODUCTO
# ==========================================

@router.post(
    "/",
    response_model=ProductoResponse,
    status_code=201
)
async def crear_producto(
    Nombre: str = Form(...),
    Descripcion: str | None = Form(None),
    Precio: Decimal = Form(...),
    Stock: int = Form(0),
    Categoria_id: int = Form(...),
    imagen: UploadFile | None = File(None),
    administrador: Usuario = Depends(obtener_administrador),
    db: Session = Depends(get_db)
):

    ruta_imagen = None

    if imagen is not None and imagen.filename:
        ruta_imagen = await guardar_imagen(imagen)

    nuevo_producto = Producto(
        Nombre=Nombre,
        Descripcion=Descripcion,
        Precio=Precio,
        Stock=Stock,
        Imagen=ruta_imagen,
        Categoria_id=Categoria_id,
        Activo=1
    )

    db.add(nuevo_producto)
    db.commit()
    db.refresh(nuevo_producto)

    return nuevo_producto

# ==========================================
# OBTENER PRODUCTO POR ID
# ==========================================

@router.get(
    "/{idProductos}",
    response_model=ProductoResponse
)
def obtener_producto(
    idProductos: int,
    db: Session = Depends(get_db)
):

    # BUSCAR PRODUCTO POR ID

    producto = db.query(Producto).filter(
        Producto.idProductos == idProductos
    ).first()

    # VERIFICAR SI EXISTE

    if producto is None:
        raise HTTPException(
            status_code=404,
            detail="El producto no existe."
        )

   
    # VERIFICAR SI ESTÁ ACTIVO

    if getattr(producto, "Activo") == 0:
        raise HTTPException(
            status_code=404,
            detail="El producto está desactivado."
        )

    return producto


# ==========================================
# MODIFICAR PRODUCTO
# ==========================================

@router.put(
    "/{idProductos}",
    response_model=ProductoResponse
)
async def modificar_producto(
    idProductos: int,
    Nombre: str = Form(...),
    Descripcion: str | None = Form(None),
    Precio: Decimal = Form(...),
    Stock: int = Form(0),
    Categoria_id: int = Form(...),
    imagen: UploadFile | None = File(None),
    administrador: Usuario = Depends(obtener_administrador),
    db: Session = Depends(get_db)
):

    producto_db = db.query(Producto).filter(
        Producto.idProductos == idProductos,
        Producto.Activo == 1
    ).first()

    if producto_db is None:
        raise HTTPException(
            status_code=404,
            detail="Producto no encontrado"
        )

    # Actualizar los datos del producto
    setattr(producto_db, "Nombre", Nombre)
    setattr(producto_db, "Descripcion", Descripcion)
    setattr(producto_db, "Precio", Precio)
    setattr(producto_db, "Stock", Stock)
    setattr(producto_db, "Categoria_id", Categoria_id)

    # Reemplazar la imagen solamente si se envía otra
    if imagen is not None and imagen.filename:
        ruta_imagen = await guardar_imagen(imagen)
        setattr(producto_db, "Imagen", ruta_imagen)

    db.commit()
    db.refresh(producto_db)

    return producto_db


# ==========================================
# DESACTIVAR PRODUCTO (BAJA LÓGICA)
# ==========================================

@router.delete("/{idProductos}")
def desactivar_producto(
    idProductos: int,
    administrador: Usuario = Depends(obtener_administrador),
    db: Session = Depends(get_db)
):

    producto_db = db.query(Producto).filter(
        Producto.idProductos == idProductos,
        Producto.Activo == 1
    ).first()

    if producto_db is None:
        raise HTTPException(
            status_code=404,
            detail="Producto no encontrado"
        )

    setattr(producto_db, "Activo", 0)

    db.commit()

    return {
        "mensaje": "Producto desactivado correctamente"
    }



# ==========================================
# REACTIVAR PRODUCTO
# ==========================================

@router.patch("/{idProductos}/activar")
def activar_producto(
    idProductos: int,
    administrador: Usuario = Depends(obtener_administrador),
    db: Session = Depends(get_db)
):

    producto_db = db.query(Producto).filter(
        Producto.idProductos == idProductos,
        Producto.Activo == 0
    ).first()

    if producto_db is None:
        raise HTTPException(
            status_code=404,
            detail="Producto desactivado no encontrado"
        )

    setattr(producto_db, "Activo", 1)

    db.commit()

    return {
        "mensaje": "Producto activado correctamente"
    }
