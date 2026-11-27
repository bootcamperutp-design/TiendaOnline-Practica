# TiendaOnline

Proyecto didáctico de una tienda online desarrollado con React, FastAPI y MySQL.

El objetivo es utilizar este proyecto como material de práctica y aprendizaje de desarrollo web, trabajando tanto el frontend como el backend.

## Tecnologías utilizadas

### Frontend
- React
- Vite
- React Router
- Axios

### Backend
- Python
- FastAPI
- SQLAlchemy
- PyMySQL
- JWT
- Argon2

### Base de datos
- MySQL 8 o superior
- MySQL Workbench (para administrar e importar la base de datos)

## Estructura del proyecto

```text
TiendaOnline/
├── Backend/
│   ├── app/
│   ├── database/
│   │   └── BaseTienda.sql
│   ├── uploads/
│   └── requirements.txt
│
├── Frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── package-lock.json
│
└── README.md
```

## Requisitos previos

Antes de ejecutar el proyecto, se necesita instalar:

- Python 3.13 o compatible con las dependencias.
- Node.js y npm.
- MySQL Server 8 o superior.
- MySQL Workbench.

## 1. Descargar el proyecto

Descargar el repositorio desde GitHub y descomprimirlo en una carpeta local.

## 2. Configurar la base de datos

1. Abrir MySQL Workbench.
2. Crear una base de datos llamada `Tienda`.
3. Abrir el archivo `Backend/database/BaseTienda.sql`.
4. Ejecutar el script para crear las tablas y cargar los datos de prueba.

**Importante:** el script elimina y vuelve a crear las tablas incluidas en él. No ejecutarlo sobre una base de datos que contenga información que se quiera conservar.

## 3. Configurar el Backend

Abrir una terminal dentro de la carpeta `Backend`.

Crear un entorno virtual:

```powershell
python -m venv venv
```

Activarlo:

```powershell
.\venv\Scripts\Activate.ps1
```

Instalar las dependencias:

```powershell
pip install -r requirements.txt
```

Crear el archivo `.env` tomando como referencia `.env.example` y configurar una clave secreta propia para JWT.

Revisar `app/database.py` y adaptar los datos de conexión a MySQL:

- DB_USER
- DB_PASSWORD
- DB_HOST
- DB_PORT
- DB_NAME

Iniciar el servidor:

```powershell
uvicorn app.main:app --reload
```

La documentación interactiva de la API estará disponible en:

http://127.0.0.1:8000/docs

## 4. Configurar el Frontend

Abrir otra terminal dentro de la carpeta `Frontend`.

Instalar las dependencias:

```powershell
npm install
```

Iniciar el servidor de desarrollo:

```powershell
npm run dev
```

Vite mostrará la dirección local para abrir la tienda en el navegador.

## Observaciones

- Cada alumno debe utilizar su propia instalación de MySQL.
- Cada alumno debe configurar sus credenciales de conexión.
- El archivo `.env` no se incluye en el repositorio por contener información privada.
- Las carpetas `venv` y `node_modules` tampoco se incluyen: se generan localmente siguiendo estas instrucciones.
- Este proyecto tiene fines educativos y de práctica.

