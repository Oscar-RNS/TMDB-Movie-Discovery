# 🎬 TMDB — Movie Discovery

> Aplicación web de descubrimiento de películas construida con **React**, **TypeScript** y **Tailwind CSS 4**, conectada a la API de [The Movie Database](https://www.themoviedb.org/).

![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-5-36C2F0?logo=reactquery&logoColor=white)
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
| 📱 Responsive | Diseño adaptable a móvil, tablet y escritorio |
| ⏳ Estados UX | Indicadores de carga, error y estado vacío |

---

## 🛠️ Stack técnico

- **Frontend:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build:** [Vite 7](https://vitejs.dev/)
- **Estilos:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Datos:** [TanStack Query v5](https://tanstack.com/query/latest)
- **API:** [TMDB API v3](https://developer.themoviedb.org/)

---

## 📁 Estructura del proyecto

```text
tmdb-movie/
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── .env.example
├── public/
│   └── tmdb-movie.png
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
| `src/main.tsx` | Punto de entrada: monta React con `QueryProvider`, `WatchlistProvider` y `BrowserRouter`. |
| `src/app/` | Composición de la app y proveedores globales. `App.tsx` declara las rutas `/`, `/movie/:movieId` y `/watchlist`. |
| `src/components/` | UI reutilizable: `layout/` para cabecera y pie; `movies/` para hero, tarjeta y grilla de resultados. |
| `src/features/movies/` | Dominio de películas: tipos, llamadas a la API, hooks de TanStack Query y páginas de descubrimiento y detalle. |
| `src/features/watchlist/` | Estado de la watchlist, persistencia en `localStorage` y su página. |
| `src/lib/tmdb.ts` | Cliente de axios, variables de entorno TMDB y helper de URLs de imágenes. |
| `src/styles/app.css` | Entrada de Tailwind CSS 4 y estilos globales. |
| `public/` | Assets estáticos servidos tal cual. |
| Raíz | Configuración de Vite, TypeScript, dependencias y plantilla de variables de entorno. |

---

## 🚀 Puesta en marcha

### Prerrequisitos

- **Node.js** `20.19+` o `22.12+`
- **API Read Access Token** de TMDB → [Obtener token](https://www.themoviedb.org/settings/api)

### Instalación

```bash
# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env   

```

Agrega tu API Read Access Token en `.env` y ejecuta:
```bash
npm run dev
```