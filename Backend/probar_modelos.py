# test_database.py
# ============================================================
# PRUEBA DE CONEXIÓN, MODELOS Y CONSULTAS
# Proyecto: Tienda Online
# ============================================================

from sqlalchemy import text
from sqlalchemy.orm import configure_mappers

from app.database import engine, SessionLocal

from app.models import (
    Usuario,
    Categoria,
    Producto,
    Pedido,
    DetallePedido
)


# ============================================================
# 1. PROBAR CONEXIÓN A MYSQL
# ============================================================

def probar_conexion():

    print("\n1. PROBANDO CONEXIÓN A MYSQL")

    with engine.connect() as conexion:

        resultado = conexion.execute(text("SELECT 1"))

        print("Resultado:", resultado.scalar())

    print("Conexión a MySQL correcta")


# ============================================================
# 2. VALIDAR MODELOS Y RELACIONES
# ============================================================

def probar_modelos():

    print("\n2. VALIDANDO MODELOS Y RELACIONES")

    configure_mappers()

    print("Modelos y relaciones configurados correctamente")


# ============================================================
# 3. PROBAR CONSULTAS A LAS CINCO TABLAS
# ============================================================

def probar_consultas():

    print("\n3. PROBANDO CONSULTAS")

    db = SessionLocal()

    try:

        print("Usuarios:", db.query(Usuario).count())

        print("Categorías:", db.query(Categoria).count())

        print("Productos:", db.query(Producto).count())

        print("Pedidos:", db.query(Pedido).count())

        print(
            "Detalles de pedidos:",
            db.query(DetallePedido).count()
        )

        print("\nConsultas realizadas correctamente")

    finally:

        db.close()


# ============================================================
# 4. EJECUTAR TODAS LAS PRUEBAS
# ============================================================

if __name__ == "__main__":

    try:

        probar_conexion()
        probar_modelos()
        probar_consultas()

        print("\nPRUEBA FINALIZADA CORRECTAMENTE")

    except Exception as error:

        print("\nERROR DURANTE LA PRUEBA")
        print("Tipo de error:", type(error).__name__)
        print("Detalle:", error)
