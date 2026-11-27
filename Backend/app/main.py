
from fastapi import FastAPI
from sqlalchemy import text
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine
from app.routers.productos import router as productos_router
from app.routers.usuarios import router as usuarios_router
from app.routers.categorias import router as categorias_router
from app.routers.pedidos import router as pedidos_router
from app.routers.estadisticas import router as estadisticas_router

from pathlib import Path
from fastapi.staticfiles import StaticFiles


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

# RUTA DE ALMACENAMIENTO DE IMÁGENES

BASE_DIR = Path(__file__).resolve().parent.parent

UPLOADS_DIR = BASE_DIR / "uploads"

PRODUCTOS_DIR = UPLOADS_DIR / "productos"

PRODUCTOS_DIR.mkdir(parents=True, exist_ok=True)


# PUBLICAR ARCHIVOS ESTÁTICOS

app.mount(
    "/uploads",
    StaticFiles(directory=str(UPLOADS_DIR)),
    name="uploads"
)




# REGISTRAR ROUTERS
app.include_router(productos_router)
app.include_router(usuarios_router)
app.include_router(categorias_router)
app.include_router(pedidos_router)
app.include_router(estadisticas_router)
