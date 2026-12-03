# 🎬 TMDB — Movie Discovery

> Aplicación web de descubrimiento de películas construida con **React**, **TypeScript** y **Tailwind CSS 4**, conectada a la API de [The Movie Database](https://www.themoviedb.org/) a través de un proxy **Express**.

![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-5-36C2F0?logo=reactquery&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20.19%2B%20%7C%2022.12%2B-339933?logo=node.js&logoColor=white)

---

## ✨ Características

| Funcionalidad | Descripción |
|---|---|
| 🎥 Catálogos | En cartelera, Populares, Mejor valoradas y Próximos estrenos |
| 🔍 Búsqueda remota | Búsqueda de películas por título en tiempo real |
| 🏷️ Filtros | Por género y año de estreno |
| ↕️ Ordenamiento | Por popularidad, calificación, fecha o título |
| 📄 Paginación | Carga remota de resultados sin recargar la página |
| 📋 Ficha de detalle | Sinopsis, reparto, tráiler y recomendaciones |
| ❤️ Watchlist | Lista de deseos persistente en `localStorage` |
| 🔐 Token protegido | El frontend nunca recibe el token de TMDB; el proxy Express lo inyecta en el servidor |
| 📱 Responsive | Diseño adaptable a móvil, tablet y escritorio |
| ⏳ Estados UX | Indicadores de carga, error y estado vacío |

---

## 🛠️ Stack técnico

- **Frontend:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build:** [Vite 7](https://vitejs.dev/)
- **Estilos:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Datos:** [TanStack Query v5](https://tanstack.com/query/latest)
- **Backend:** [Express 5](https://expressjs.com/) (proxy de TMDB)
- **API:** [TMDB API v3](https://developer.themoviedb.org/), consumida desde el proxy

---

## 🔐 Proxy de TMDB

El frontend ya no llama directamente a TMDB ni conoce el token de acceso. Todas las peticiones salen a `/api/tmdb` y, en desarrollo, Vite las redirige al proxy Express:

```text
Navegador → /api/tmdb/* → Vite dev proxy → Express (127.0.0.1:3001) → TMDB API
```

El proxy vive en `tmdb-backend/` y agrega el header `Authorization: Bearer <TMDB_ACCESS_TOKEN>` antes de reenviar la petición. El token se lee solo desde `tmdb-backend/.env`; nunca se incluye en el bundle del frontend.

En producción no existe el proxy de desarrollo de Vite: el servidor que publique el frontend debe enrutar `/api/tmdb` al servicio Express, o ambos deben servirse detrás del mismo origen.

> ⚠️ No uses el prefijo `VITE_` para el token. Vite expone al navegador toda variable de entorno que empiece con ese prefijo.

---

## 📁 Estructura del proyecto

```text
tmdb-movie/
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── public/
│   └── tmdb-movie.png
├── tmdb-backend/
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
└── src/
    ├── main.tsx
    ├── app/
    │   ├── App.tsx
    │   └── providers/QueryProvider.tsx
    ├── components/
    │   ├── layout/
    │   │   ├── Header.tsx
    │   │   └── Footer.tsx
    │   └── movies/
    │       ├── DiscoverHero.tsx
    │       ├── MovieCard.tsx
    │       └── MovieGrid.tsx
    ├── features/
    │   ├── movies/
    │   │   ├── api/movieApi.ts
    │   │   ├── hooks/useMovies.ts
    │   │   ├── pages/DiscoverPage.tsx
    │   │   ├── pages/MovieDetailsPage.tsx
    │   │   └── types.ts
    │   └── watchlist/
    │       ├── WatchlistProvider.tsx
    │       └── WatchlistPage.tsx
    ├── lib/
    │   └── tmdb.ts
    └── styles/
        └── app.css
```

| Ruta | Responsabilidad |
|---|---|
| `tmdb-backend/server.js` | Proxy Express: recibe `/api/tmdb/*`, agrega el token desde `TMDB_ACCESS_TOKEN` y reenvía la petición a TMDB. |
| `tmdb-backend/.env.example` | Plantilla del puerto, token y URL base de TMDB para el backend. |
| `vite.config.ts` | Configura el proxy de desarrollo `/api/tmdb` → `http://127.0.0.1:3001`. |
| `src/main.tsx` | Punto de entrada: monta React con `QueryProvider`, `WatchlistProvider` y `BrowserRouter`. |
| `src/app/` | Composición de la app y proveedores globales. `App.tsx` declara las rutas `/`, `/movie/:movieId` y `/watchlist`. |
| `src/components/` | UI reutilizable: `layout/` para cabecera y pie; `movies/` para hero, tarjeta y grilla de resultados. |
| `src/features/movies/` | Dominio de películas: tipos, llamadas al proxy, hooks de TanStack Query y páginas de descubrimiento y detalle. |
| `src/features/watchlist/` | Estado de la watchlist, persistencia en `localStorage` y su página. |
| `src/lib/tmdb.ts` | Cliente de axios apuntando a `/api/tmdb` y helper de URLs de imágenes. No contiene el token. |
| `src/styles/app.css` | Entrada de Tailwind CSS 4 y estilos globales. |
| `public/` | Assets estáticos servidos tal cual. |
| Raíz | Configuración de Vite, TypeScript, dependencias del frontend y plantilla de variables de entorno. |

---

## 🚀 Puesta en marcha

### Prerrequisitos

- **Node.js** `20.19+` o `22.12+`
- **API Read Access Token** de TMDB → [Obtener token](https://www.themoviedb.org/settings/api)

### 1. Instalar dependencias

```bash
# Frontend (raíz)
npm install

# Proxy Express
npm --prefix tmdb-backend install
```

### 2. Configurar variables de entorno

```bash
cp .env.example .env
cp tmdb-backend/.env.example tmdb-backend/.env
```

Verificá que `tmdb-backend/.env` quede así, con tu API Read Access Token:

```dotenv
PORT=3001
TMDB_ACCESS_TOKEN=tu_api_read_access_token
TMDB_BASE_URL=https://api.themoviedb.org/3
```

Después de copiar la plantilla, reemplazá el contenido del `.env` raíz por:

```dotenv
VITE_TMDB_IMAGE_URL=https://image.tmdb.org/t/p
```

> El token debe quedar únicamente en `tmdb-backend/.env`. No lo pongas en el `.env` raíz ni en variables con prefijo `VITE_`.

### 3. Arrancar ambos servicios

En una terminal, arrancá el proxy:

```bash
cd tmdb-backend
node server.js
```

En otra terminal, arrancá el frontend:

```bash
npm run dev
```

Abrí `http://localhost:5173`. Vite redirige `/api/tmdb` al proxy en `http://127.0.0.1:3001`.