# Retro Sanctuary API

API REST para registrar consolas retro y videojuegos de colección.

## Tecnologías

- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- bcrypt

## Instalación

1. Clonar repositorio

git clone <repo>

2. Instalar dependencias

npm install

3. Crear archivo .env

PORT=3000
MONGO_URI=tu_uri_mongo
JWT_SECRET=secreto

4. Ejecutar proyecto

npm run dev

## Endpoints principales

Auth
POST /api/auth/register
POST /api/auth/login

Consolas
GET /api/consoles
POST /api/consoles

Videojuegos
GET /api/games
POST /api/games
PUT /api/games/:id
DELETE /api/games/:id
