# ForIT Task Challenge 2026

Aplicacion de lista de tareas creada para el challenge de ingreso a ForIT 2026.

El proyecto esta dividido en dos carpetas:

- `backend`: API REST con Node.js, Express y almacenamiento temporal en memoria.
- `frontend`: aplicacion React creada con Vite.

## Tecnologias

- JavaScript
- Node.js
- Express
- React
- Vite
- React Router
- CSS

## Funcionalidades

- Listar tareas.
- Crear tareas.
- Editar tareas.
- Marcar tareas como completadas o pendientes.
- Eliminar tareas con confirmacion.
- Manejo basico de errores.
- Variables de entorno para backend y frontend.

## Estructura

```text
forit-task-challenge-2026/
  backend/
    src/
      index.js
    .env.example
    package.json
  frontend/
    src/
      components/
        TaskForm.jsx
        TaskItem.jsx
        TaskList.jsx
      App.jsx
      main.jsx
    .env.example
    package.json
```

## Instalacion

Clonar el repositorio e instalar dependencias en ambas carpetas:

```bash
cd backend
npm install

cd ../frontend
npm install
```

## Variables de entorno

Crear los archivos `.env` tomando como base los `.env.example`.

Backend:

```bash
cd backend
copy .env.example .env
```

Frontend:

```bash
cd frontend
copy .env.example .env
```

Valores usados por defecto:

```env
PORT=3001
FRONTEND_URL=http://localhost:5173
```

```env
VITE_API_URL=http://localhost:3001/api
```

## Ejecutar el proyecto

En una terminal, iniciar el backend:

```bash
cd backend
npm run dev
```

En otra terminal, iniciar el frontend:

```bash
cd frontend
npm run dev
```

Luego abrir:

```text
http://localhost:5173
```

La API queda disponible en:

```text
http://localhost:3001/api/tasks
```

## Endpoints

| Metodo | Endpoint | Descripcion |
| --- | --- | --- |
| GET | `/api/tasks` | Obtener todas las tareas |
| POST | `/api/tasks` | Crear una tarea |
| PUT | `/api/tasks/:id` | Actualizar una tarea |
| DELETE | `/api/tasks/:id` | Eliminar una tarea |

## Formato de tarea

```json
{
  "id": 1,
  "title": "Crear backend con Express",
  "completed": false
}
```

## Scripts utiles

Backend:

```bash
npm run dev
npm start
```

Frontend:

```bash
npm run dev
npm run build
npm run lint
```

## Screenshots

Guardar las capturas en `docs/screenshots/`.

### Lista de tareas

![Lista de tareas](./docs/screenshots/01-task-list.png)

### Crear tarea

![Crear tarea](./docs/screenshots/02-create-task.png)

### Editar tarea

![Editar tarea](./docs/screenshots/03-edit-task.png)

### Completar tarea

![Completar tarea](./docs/screenshots/04-complete-task.png)

### Eliminar tarea

![Eliminar tarea](./docs/screenshots/05-delete-task.png)

## Notas

Las tareas se guardan en memoria, por lo que se reinician cuando se apaga el servidor del backend.
