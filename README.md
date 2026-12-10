# Turing Tickets — Frontend

Interfaz web de un sistema de **tickets de soporte TI**: landing basada en el **wireframe B** para mi prueba técnica de Turing-IA, con una sección de tickets alimentada por una API propia, inicio de sesión con dos roles y gestión completa de tickets.

La API está en [turing-tickets-backend](https://github.com/80chucho08/turing-tickets-backend).

- **Sitio en producción:** https://turing-tickets-frontend.vercel.app
- **API en producción:** https://turing-tickets-api.onrender.com · [Swagger](https://turing-tickets-api.onrender.com/docs)

> La API está en el plan gratuito de Render: si lleva un rato sin uso, la primera petición tarda unos 50 segundos mientras se despierta.

## Funcionalidades

- **Landing (wireframe B):** hero, lista de tickets desde la API, bloque CTA dividido, 3 planes de precios con cambio mensual/anual y footer.
- **Sección de tickets conectada a la API:** tarjetas en dos filas de 3, filtros por categoría, estado y prioridad, búsqueda con paginación.
- **Sesión:** registro e inicio de sesión con JWT, rutas protegidas y cierre de sesión automático si el token expira.
- **Usuario:** levanta tickets, ve el detalle y da seguimiento con comentarios.
- **Admin:** ve todos los tickets y, desde el detalle, cambia estado y prioridad, asigna al responsable (o puede asignarlo a el mismo) y elimina con un diálogo de confirmación.
- **Responsive:** móvil, tablet y escritorio, sin desbordes de 320 a 1440 px y con áreas táctiles amplias.
- Validación de formularios en el cliente y errores de la API traducidos al español junto a cada campo.

## Stack

| Uso | Tecnología |
| --- | --- |
| UI | React 19 (JavaScript) |
| Build y dev server | Vite |
| Rutas | React Router 7 |
| Estilos | CSS plano con metodología **BEM** y variables CSS |
| Peticiones | `fetch` con un cliente propio (`apiClient`) |
| Estado de sesión | Context + `localStorage` |
| Calidad | ESLint |

Sin librerías de UI ni de estado: todo está hecho con React y CSS.

## Requisitos

- Node.js 20 o superior y npm
- La API corriendo (ver el [README del backend](https://github.com/80chucho08/turing-tickets-backend#instalación-y-ejecución-local))

## Instalación y ejecución local

```powershell
git clone https://github.com/80chucho08/turing-tickets-frontend.git
cd turing-tickets-frontend
npm install
copy .env.example .env
npm run dev
```

La app queda en http://localhost:5173.

### Variables de entorno

| Variable | Descripción | Valor local |
| --- | --- | --- |
| `VITE_API_URL` | URL base de la API | `http://localhost:8000` |

### Scripts

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con recarga |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Sirve el build para revisarlo |
| `npm run lint` | Revisa el código con ESLint |

## Usuarios de prueba

Los crea el seed del backend.

| Rol | Email | Contraseña |
| --- | --- | --- |
| admin | admin@example.com | Admin123! |
| user | maria@example.com | Usuario123! |

## Páginas

| Ruta | Página | Acceso |
| --- | --- | --- |
| `/` | Landing con la sección de tickets | Pública (los tickets piden sesión) |
| `/login` | Iniciar sesión | Pública |
| `/register` | Crear cuenta | Pública |
| `/tickets/new` | Levantar un ticket | Con sesión |
| `/tickets/:id` | Detalle, comentarios y panel de admin | Con sesión (autor o admin) |
| `*` | Página 404 | Pública |

## Arquitectura y decisiones

- **Capa de API (`src/api/`):** un único `apiClient` agrega el token, convierte las respuestas de error en `ApiError` con el código HTTP y traduce los errores de validación por campo. Cada recurso (`tickets`, `comments`, `auth`…) tiene su propio módulo y los componentes nunca llaman a `fetch` directamente.
- **Hooks propios:**
  - `useApiQuery`: carga datos con estado de carga/error, cancela peticiones viejas con `AbortController` y puede conservar los datos anteriores mientras llega la siguiente página.
  - `useAuth`: sesión actual y acciones de login/logout.
  - `useCatalogs`: categorías, prioridades y estados para filtros y formularios.
  - `useDebouncedValue`: espera a que el usuario deje de escribir antes de buscar.
- **Sesión:** `AuthProvider` guarda el token en `localStorage` (solo `tokenStorage` lo toca), valida la sesión con `/auth/me` al cargar y cierra sesión si la API responde 401.
- **Rutas protegidas:** `ProtectedRoute` manda al login y, al entrar, regresa a la página que se intentaba abrir.
- **Componentes:** cada uno en su carpeta con su `.jsx` y su `.css`; las páginas solo componen secciones y manejan la navegación.
- **CSS con BEM:** bloques como `ticket-card`, `ticket-card__title`, `ticket-card--large`; los colores, espacios y radios salen de variables en `styles/variables.css`.
- **HTML semántico y accesibilidad:** `header`, `main`, `section`, `article`, `nav`; etiquetas en todos los campos, `aria-live` en avisos, foco visible y `<dialog>` nativo para confirmar acciones destructivas.

## Deploy

Desplegado en [Vercel](https://vercel.com) con el preset de Vite y la variable `VITE_API_URL` apuntando a la API de Render. El archivo [`vercel.json`](vercel.json) redirige todas las rutas a `index.html` para que React Router resuelva rutas como `/tickets/5` al recargar o abrir un enlace directo.

## Estructura de carpetas

```
src/
├── api/           # cliente HTTP y un módulo por recurso
├── components/    # componentes reutilizables y secciones (carpeta por componente)
├── context/       # contexto de autenticación
├── data/          # datos estáticos (planes de precios)
├── hooks/         # hooks propios
├── pages/         # páginas por ruta
├── styles/        # variables, base y estilos globales (botones, formularios, páginas)
├── utils/         # validación y formato
├── App.jsx        # rutas
└── main.jsx       # punto de entrada
```

## Autor

**Jesus Alfonso Navarro Carbajal** — prueba técnica para Turing-IA, diciembre 2026.
