# 🎬 CineApp - Sistema Web de Cartelera de Cine

## Descripción
Plataforma web que permite a los usuarios consultar la cartelera de películas en diferentes cines, ver detalles de películas, conocer promociones vigentes y dejar opiniones.

## Caso de Estudio
Sistema web de información y gestión de cartelera cinematográfica para cines.

## Tecnologías
- **Frontend:** React 18 + Vite + CSS Modules
- **Backend:** Node.js + Express
- **Base de datos:** PostgreSQL
- **Gestión:** GitHub Projects (Scrum)

## Estructura del Proyecto
```
cine-app/
├── frontend/
│   └── src/
│       ├── components/    # Componentes reutilizables
│       ├── pages/         # Páginas principales
│       └── styles/        # Estilos CSS
├── backend/
│   └── src/
│       ├── controllers/   # Controladores de rutas
│       ├── models/        # Modelos de datos
│       ├── routes/        # Definición de rutas API
│       └── services/      # Lógica de negocio
├── database/
│   └── schema.sql         # Esquema de base de datos
└── README.md
```

## Épica
**EP-001:** Plataforma Web de Cartelera de Cine

## Features
| ID | Feature |
|----|---------|
| F-001 | Gestión y visualización de cartelera |
| F-002 | Búsqueda y filtrado de películas |
| F-003 | Detalle de películas |
| F-004 | Sistema de promociones |
| F-005 | Sistema de opiniones |
| F-006 | Administración de programación |

## Historias de Usuario - Sprint 1
| ID | Historia | Puntos | Estado |
|----|----------|--------|--------|
| HU-001 | Ver cartelera del día | 8 | ✅ Done |
| HU-002 | Buscar películas por título/género | 5 | ✅ Done |
| HU-003 | Ver detalles de película | 8 | ✅ Done |

## Equipo Scrum
| Nombre | Rol |
|--------|-----|
| Carlos A. Núñez Vargas | Scrum Master / Developer |
| Juan Pérez López | Product Owner |
| María García Ríos | Developer |
| Andrés Martínez | Developer |

## Instalación

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Sprint 1 - Incremento
- ✅ Consulta de cartelera diaria
- ✅ Búsqueda por título y filtro por género
- ✅ Vista de detalle con elenco, director y opiniones
- 🔄 Integración de opiniones en tiempo real (en progreso)

## Autor
**Carlos Andrés Núñez Vargas**
Desarrollo de Software - Unidad 1
