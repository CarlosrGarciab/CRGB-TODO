# To-Do

Aplicación web para organizar tareas, hecha con React como proyecto de un curso. Las tareas se guardan en un backend de práctica con json-server.

## Qué se puede hacer

- **Tareas:** crear, ver, editar, completar, reabrir y borrar. Antes de borrar, pide confirmación.
- **Prioridad y vencimiento:** cada tarea tiene una prioridad (baja, media o alta) y una fecha de vencimiento opcional, que no puede ser anterior a hoy.

Los formularios avisan si falta un dato o si no es válido. En las tareas y los usuarios, la app también avisa cuando está cargando o cuando no se pudo conectar con el backend.

## Tecnologías

- [React](https://react.dev) y [Vite](https://vite.dev)
- [React Router](https://reactrouter.com) para las páginas
- [Axios](https://axios-http.com) para los pedidos al backend
- [json-server](https://github.com/typicode/json-server) como backend de práctica

## Cómo usarla

Se necesita [Node.js](https://nodejs.org) 22.13 o una versión más nueva.

1. Descargar el proyecto e instalar las dependencias:

   ```bash
   git clone https://github.com/CarlosrGarciab/CRGB-TODO.git
   cd CRGB-TODO
   npm install
   ```

2. Prender el backend:

   ```bash
   npx json-server --watch db.json --port 3001
   ```

3. En otra terminal, dentro de la misma carpeta, prender la app:

   ```bash
   npm run dev
   ```

4. Abrir en el navegador la dirección que muestra la terminal, normalmente http://localhost:5173.

Las dos terminales tienen que quedar abiertas mientras se usa la app.

> Si PowerShell bloquea estos comandos en Windows, usar `npm.cmd` y `npx.cmd` en lugar de `npm` y `npx`.

## Páginas

| Dirección | Qué muestra |
|---|---|
| `/` | Tareas pendientes y completadas |
| `/tasks/new` | Formulario para crear una tarea |
| `/tasks/:id` | Detalle de una tarea |
| `/tasks/:id/edit` | Formulario para editar una tarea |
| `/languages` | Lenguajes con likes |
| `/users` | Lista de usuarios y formulario |
| `/contacts` | Lista de contactos |
| `/contacts/new` | Formulario para agregar un contacto |
| `/contacts/:id` | Detalle de un contacto |

## Carpetas

```
db.json          Datos del backend: tareas y usuarios
src/
  api/           Funciones que hablan con el backend
  components/    Partes que se reutilizan: formularios, listas, menú
  data/          Contactos iniciales
  hooks/         Lógica reutilizable, como useTasks
  pages/         Una página por cada dirección
  App.jsx        Las rutas de la app
```

## Dónde se guardan los datos

- **Tareas y usuarios:** en `db.json`, a través del backend.
- **Contactos:** en el navegador, con `localStorage`.