# RecipeNest

A full-stack recipe-sharing platform where chefs can publish and manage recipes, and visitors can browse chef profiles and culinary creations.

**Backend** — ASP.NET Core 10 REST API · PostgreSQL (NeonDB) · JWT auth  
**Frontend** — React 18 · Vite · React Router v6 · deployed on Vercel

---

## Repository Structure

```
recipenest/
├── RecipeNest.API/          # ASP.NET Core Web API
├── recipenest-frontend/     # React / Vite SPA
├── render.yaml              # Render deployment config (backend)
├── SETUP.md                 # Local development guide
└── README.md
```

---

## Quick Start

### 1 — Backend

```bash
cd RecipeNest.API
dotnet restore
dotnet run
# API running at http://localhost:5000
```

### 2 — Frontend

```bash
cd recipenest-frontend
npm install
npm run dev
# App running at http://localhost:5173
```

> The backend automatically applies EF Core migrations on first run — no manual database setup needed.

---

## Deployment

| Service | Platform | Config file |
|---|---|---|
| API | [Render](https://render.com) (Docker) | `render.yaml` |
| Frontend | [Vercel](https://vercel.com) | `recipenest-frontend/vercel.json` |

See [SETUP.md § Deployment](./SETUP.md#8-deployment) for the full step-by-step guide.

---

## Tech Stack

### Backend
| | |
|---|---|
| Runtime | .NET 10 / ASP.NET Core |
| ORM | Entity Framework Core 9 |
| Database | PostgreSQL via NeonDB |
| Auth | JWT Bearer + BCrypt |
| Container | Docker (multi-stage) |

### Frontend
| | |
|---|---|
| Framework | React 18 |
| Build tool | Vite 5 |
| Routing | React Router v6 |
| HTTP | Fetch API (custom service layer) |
| Hosting | Vercel |

---

## Documentation

- [Backend README](./RecipeNest.API/README.md)
- [Frontend README](./recipenest-frontend/README.md)
- [Setup Guide](./SETUP.md)
