# 🎬 TMDB — Movie Discovery

> Aplicación web de descubrimiento de películas construida con **React**, **TypeScript** y **Tailwind CSS 4**, conectada a la API de [The Movie Database](https://www.themoviedb.org/).

![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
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

- **Frontend:** [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build:** [Vite 6](https://vitejs.dev/)
- **Estilos:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Datos:** [TanStack Query v5](https://tanstack.com/query/latest)
- **API:** [TMDB API v3](https://developer.themoviedb.org/)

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