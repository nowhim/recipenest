# Render Deployment Guide

This file explains `render.yaml` and how to deploy the RecipeNest API to [Render](https://render.com).

> This project uses **two separate GitHub repositories** — one for the backend, one for the frontend.
> `render.yaml` lives inside the `RecipeNest.API` repo at its root.

---

## Repo Structure (Separate Repos)

```
GitHub repo 1: recipenest-api        ← push RecipeNest.API/ folder here
├── render.yaml                       ← must be at the root of this repo
├── Dockerfile
├── Program.cs
└── ...

GitHub repo 2: recipenest-frontend   ← push recipenest-frontend/ folder here
├── vercel.json
├── src/
└── ...
```

---

## What's inside `render.yaml`

```yaml
services:
  - type: web
    name: recipenest-api
    runtime: docker
    dockerfilePath: ./Dockerfile       # Dockerfile is at the root of this repo
    dockerContext: .                   # Build context is the whole repo root

    envVars:
      - key: ASPNETCORE_ENVIRONMENT
        value: Production

      - key: ConnectionStrings__DefaultConnection
        sync: false                    # Secret — set manually in dashboard

      - key: Jwt__Key
        sync: false                    # Secret — set manually in dashboard

      - key: AllowedOrigins
        sync: false                    # Secret — set manually in dashboard
```

`sync: false` means the value is **not** stored in the YAML — you set it in the Render dashboard. This keeps secrets out of the repository.

---

## Deploy Steps

### 1. Push the backend repo to GitHub

Inside `RecipeNest.API/`, initialize and push as its own repo:

```bash
cd RecipeNest.API

git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/recipenest-api.git
git push -u origin main
```

### 2. Create a Blueprint on Render

1. Log in to [render.com](https://render.com)
2. Click **New +** → **Blueprint** ← (not "Web Service")
3. Connect your GitHub `recipenest-api` repository
4. Render finds `render.yaml` at the repo root and lists the `recipenest-api` service
5. Click **Apply**

### 3. Set Secret Environment Variables

After applying the Blueprint, go to your service → **Environment** tab and add:

| Variable | Value |
|---|---|
| `ConnectionStrings__DefaultConnection` | Your NeonDB connection string |
| `Jwt__Key` | A random 32+ character string |
| `AllowedOrigins` | Your Vercel frontend URL (fill after deploying frontend) |

### 4. Deploy

Render starts the Docker build automatically.  
Note your service URL — e.g. `https://recipenest-api.onrender.com`.

---

## Environment Variables Reference

| Variable | Required | Description |
|---|---|---|
| `ConnectionStrings__DefaultConnection` | Yes | PostgreSQL connection string (NeonDB) |
| `Jwt__Key` | Yes | JWT signing secret (min 32 chars) |
| `AllowedOrigins` | Yes | Comma-separated frontend origins for CORS |
| `ASPNETCORE_ENVIRONMENT` | Yes | Set to `Production` (already in render.yaml) |
| `PORT` | Auto | Injected by Render — the API reads it automatically |

---

## Troubleshooting

| Problem | Cause | Fix |
|---|---|---|
| Render doesn't detect `render.yaml` | Used "New Web Service" instead of Blueprint | Delete the service, use **New → Blueprint** |
| Build fails: Dockerfile not found | Wrong path | `render.yaml` and `Dockerfile` must be in the same repo root |
| App crashes on start | Missing env var | Check all 3 secret vars are set in the Environment tab |
| CORS errors from frontend | `AllowedOrigins` wrong | Set to exact Vercel URL — no trailing slash |
| Cold start takes ~30 seconds | Render free tier sleeps after 15 min idle | Expected on free plan |
