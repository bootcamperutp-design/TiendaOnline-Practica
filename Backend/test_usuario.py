from app.models.usuario import Usuario

print("TEST DEL MODELO USUARIO")
print("-----------------------")

# 1. Comprobar el nombre de la tabla
print("Tabla:", Usuario.__tablename__)

# 2. Comprobar las columnas
print("\nColumnas del modelo:")

for columna in Usuario.__table__.columns:
    print(
        columna.name,
        "| Tipo:", columna.type,
        "| Clave primaria:", columna.primary_key,
        "| Permite NULL:", columna.nullable
    )

# 3. Comprobar que el email es único
email = Usuario.__table__.columns["Email"]
print("\nEmail único:", email.unique)

# 4. Comprobar la fecha de registro
fecha = Usuario.__table__.columns["Fecha_Creacion"]
print("Fecha de registro:", fecha.server_default)

print("\nTEST DEL MODELO FINALIZADO")
