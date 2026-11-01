# Alrededor de los EE.UU. — API (web_project_around_express)

## Descripción

Servidor back end para el proyecto "Alrededor de los EE.UU.", construido con Node.js y Express. Por ahora la API lee los datos de usuarios y tarjetas desde archivos JSON locales (carpeta `data/`) y los devuelve en formato JSON. En los siguientes sprints se conectará a una base de datos, se añadirá autenticación y se desplegará en un servidor remoto.

### Funcionalidad

- Devuelve la lista de todos los usuarios.
- Devuelve la lista de todas las tarjetas.
- Devuelve un usuario por su `_id`, o un error 404 si no existe.
- Responde con 404 y un mensaje JSON para cualquier ruta inexistente.
- Responde con 500 y un mensaje JSON si ocurre un error en el servidor.

## Rutas

| Solicitud | Respuesta | Error |
| --- | --- | --- |
| `GET /users` | Lista JSON de todos los usuarios | 500 `{ "message": "Ha ocurrido un error en el servidor" }` |
| `GET /cards` | Lista JSON de todas las tarjetas | 500 `{ "message": "Ha ocurrido un error en el servidor" }` |
| `GET /users/:id` | JSON del usuario con ese `_id` | 404 `{ "message": "ID de usuario no encontrado" }` |
| Cualquier otra ruta | — | 404 `{ "message": "Recurso solicitado no encontrado" }` |

## Tecnologías y técnicas

- **Node.js** y **Express** para el servidor y el enrutamiento.
- **TypeScript** con Módulos ES (`"type": "module"`).
- **tsx** para el modo de desarrollo con hot reload.
- Arquitectura modular: `routes/` para las rutas y `controllers/` para la lógica.
- Lectura asíncrona de archivos con `node:fs/promises` y rutas absolutas con `node:path` e `import.meta.dirname`.
- Manejo de errores con `try/catch` y middleware de error de Express.
- **ESLint** (`@eslint/js`, `typescript-eslint`) y **Prettier** (`eslint-config-prettier`) para la calidad y el formato del código.
- **EditorConfig** para un estilo consistente entre editores.

## Cómo ejecutar el proyecto

```bash
npm install       # instala las dependencias
npm run dev       # inicia el servidor con hot reload en http://localhost:3000
npm run build     # compila TypeScript de src/ a dist/
npm run start     # inicia la versión compilada en http://localhost:3000
npm run lint      # revisa el código con ESLint
```
