
from datetime import datetime
from decimal import Decimal

from app.schemas.usuario import UsuarioCreate, UsuarioResponse
from app.schemas.categoria import CategoriaCreate, CategoriaResponse
from app.schemas.producto import ProductoCreate, ProductoResponse
from app.schemas.pedido import (
    DetallePedidoCreate,
    PedidoCreate,
    PedidoResponse,
)


print("\n========== TESTING DE SCHEMAS ==========\n")


# 1. UsuarioCreate
usuario = UsuarioCreate(
    Nombre="Juan",
    Apellido="Perez",
    Email="juan@example.com",
    Password="clave123"
)

print(usuario)
print("UsuarioCreate: OK\n")


# 2. UsuarioResponse
usuario_respuesta = UsuarioResponse(
    idUsuarios=1,
    Nombre="Juan",
    Apellido="Perez",
    Email="juan@example.com",
    Rol="cliente",
    Activo=1,
    Fecha_Creacion=datetime(2026, 10, 10, 12, 0, 0)
)

print(usuario_respuesta)
print("UsuarioResponse: OK\n")


# 3. CategoriaCreate
categoria = CategoriaCreate(
    Nombre="Informatica",
    Descripcion="Productos de computacion"
)

print(categoria)
print("CategoriaCreate: OK\n")


# 4. CategoriaResponse
categoria_respuesta = CategoriaResponse(
    idCategorias=1,
    Nombre="Informatica",
    Descripcion="Productos de computacion",
    Activo=1
)

print(categoria_respuesta)
print("CategoriaResponse: OK\n")


# 5. ProductoCreate
producto = ProductoCreate(
    Nombre="Notebook",
    Descripcion="Notebook para uso general",
    Precio=Decimal("850000.00"),
    Stock=10,
    Imagen="notebook.jpg",
    Categoria_id=1
)

print(producto)
print("ProductoCreate: OK\n")


# 6. ProductoResponse
producto_respuesta = ProductoResponse(
    idProductos=1,
    Nombre="Notebook",
    Descripcion="Notebook para uso general",
    Precio=Decimal("850000.00"),
    Stock=10,
    Imagen="notebook.jpg",
    Categoria_id=1,
    Activo=1,
    Fecha_creacion=datetime(2026, 10, 10, 12, 0, 0)
)

print(producto_respuesta)
print("ProductoResponse: OK\n")


# 7. DetallePedidoCreate
detalle = DetallePedidoCreate(
    idProducto=1,
    cantidad=2
)

print(detalle)
print("DetallePedidoCreate: OK\n")


# 8. PedidoCreate
pedido = PedidoCreate(
    Usuario_id=1,
    detalles=[
        DetallePedidoCreate(idProducto=1, cantidad=2),
        DetallePedidoCreate(idProducto=2, cantidad=1)
    ],
    Direccion="Av. Colon 123",
    Ciudad="Mar del Plata",
    Codigo_Postal="7600",
    Metodo_pago="Transferencia"
)

print(pedido)
print("PedidoCreate: OK\n")


# 9. PedidoResponse
pedido_respuesta = PedidoResponse(
    idPedidos=1,
    Usuario_id=1,
    Fecha=datetime(2026, 10, 10, 12, 0, 0),
    Estado="Pendiente",
    Total=Decimal("200000.00"),
    Direccion="Av. Colon 123",
    Ciudad="Mar del Plata",
    Codigo_Postal="7600",
    Metodo_pago="Transferencia"
)

print(pedido_respuesta)
print("PedidoResponse: OK\n")


print("========== TODOS LOS TESTS FINALIZARON ==========")

