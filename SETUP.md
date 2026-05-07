# RecipeNest – Setup Guide

## Prerequisites

| Tool | Version |
|---|---|
| .NET SDK | 10.0 |
| Node.js | 18+ |

> No local database needed — the project uses [NeonDB](https://neon.tech) (cloud PostgreSQL). The connection is already configured in `appsettings.json`.

---

## 1. Backend Setup

```bash
cd RecipeNest.API
```

### 1a. Restore packages

```bash
dotnet restore
```

### 1b. Run the API

```bash
dotnet run
```

API will be available at: **http://localhost:5000**

> The app automatically applies EF Core migrations on startup — the tables in NeonDB will be created the first time you run it.

---

## 2. Frontend Setup

```bash
cd recipenest-frontend
npm install
npm run dev
```

App will run at: **http://localhost:5173**

---

## 3. Folder Structure

```
RecipeNest.API/
├── Controllers/
│   ├── AuthController.cs      ← Register & Login (JWT)
│   ├── ChefsController.cs     ← GET chefs list & detail
│   ├── RecipesController.cs   ← Full CRUD for recipes
│   └── ProfileController.cs   ← View & update own profile
├── Models/
│   ├── User.cs                ← Auth entity
│   ├── ChefProfile.cs         ← Chef info (1-to-1 with User)
│   └── Recipe.cs              ← Recipe (many-to-1 with ChefProfile)
├── Data/
│   └── AppDbContext.cs        ← EF Core context + relationships
├── DTOs/
│   ├── AuthDTOs.cs            ← Register/Login request + response
│   ├── ChefDTOs.cs            ← Chef list, detail, update profile
│   └── RecipeDTOs.cs          ← Recipe read, create, update
├── Migrations/                ← EF Core schema history
├── Program.cs                 ← DI, JWT config, CORS, EF setup
└── appsettings.json           ← Connection string & JWT key

recipenest-frontend/
├── src/
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── ChefsPage.jsx
│   │   ├── ChefDetailPage.jsx
│   │   ├── RecipesPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── AddRecipePage.jsx
│   │   ├── EditRecipePage.jsx
│   │   └── ProfileEditPage.jsx
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── ChefCard.jsx
│   │   ├── RecipeCard.jsx
│   │   └── ProtectedRoute.jsx
│   ├── context/
│   │   └── AuthContext.jsx    ← Global auth state + localStorage
│   ├── services/
│   │   └── api.js             ← All fetch calls to the backend
│   ├── App.jsx                ← React Router routes
│   ├── main.jsx               ← Entry point
│   └── index.css              ← Global styles & design system
└── vite.config.js
```

---

## 4. API Endpoints

| Method | Endpoint | Auth? | Description |
|---|---|---|---|
| POST | /api/auth/register | No | Register chef account |
| POST | /api/auth/login | No | Login, returns JWT |
| GET | /api/chefs | No | List all chefs |
| GET | /api/chefs/{id} | No | Chef profile + recipes |
| GET | /api/recipes | No | All recipes |
| GET | /api/recipes/{id} | No | Single recipe |
| GET | /api/recipes/chef/{chefId} | No | Recipes by chef |
| POST | /api/recipes | Yes | Add a recipe |
| PUT | /api/recipes/{id} | Yes | Edit own recipe |
| DELETE | /api/recipes/{id} | Yes | Delete own recipe |
| GET | /api/profile | Yes | View own profile |
| PUT | /api/profile | Yes | Update own profile |

---

## 5. Database

**Provider:** PostgreSQL via [NeonDB](https://neon.tech) (cloud-hosted)

**Connection string** (`appsettings.json`):
```
Host=ep-green-frost-ammbr8fa-pooler.c-5.us-east-1.aws.neon.tech;
Database=neondb;
Username=neondb_owner;
SSL Mode=Require;
```

### Schema

```
User (1) ──────────── (1) ChefProfile
                              │
                              │ (1)
                              │
                           (Many)
                           Recipe
```

- **User → ChefProfile**: One-to-one. A user account maps to exactly one chef profile.
- **ChefProfile → Recipe**: One-to-many. A chef can have unlimited recipes.
- **Cascade delete**: Deleting a user removes their profile and all their recipes automatically.

---

## 6. Authentication Flow

```
1. User POSTs email + password to /api/auth/login
2. API verifies password hash with BCrypt
3. API generates a signed JWT token (expires in 7 days)
4. Token contains: userId, email, chefId as claims
5. Frontend stores token in localStorage
6. Every protected request sends: Authorization: Bearer <token>
7. ASP.NET Core validates the token on every [Authorize] endpoint
```

---

## 7. LINQ Queries Reference

| Location | LINQ Operation |
|---|---|
| `ChefsController.GetAllChefs` | `.Select()`, `.OrderBy()`, subquery for `RecipeCount` |
| `ChefsController.GetChefById` | `.Where()`, `.OrderByDescending()`, nested `.Select()` |
| `RecipesController.GetAllRecipes` | `.Include()`, `.OrderByDescending()`, `.Select()` |
| `RecipesController.GetRecipesByChef` | `.Where(r => r.ChefId == chefId)` |
| `RecipesController.UpdateRecipe` | `.FirstOrDefaultAsync(r => r.Id == id && r.ChefId == chefId)` |
| `AuthController.Login` | `.Include(u => u.ChefProfile)`, `.FirstOrDefaultAsync()` |
| `AuthController.Register` | `.AnyAsync(u => u.Email == dto.Email)` |

---

## 8. Deployment

### Backend → Render

1. Push the repo to GitHub.
2. Go to [render.com](https://render.com) → **New → Web Service** → connect your GitHub repo.
3. Render auto-detects `render.yaml` — select the `recipenest-api` service.
4. In the service dashboard, add these **secret** environment variables:

   | Key | Value |
   |---|---|
   | `ConnectionStrings__DefaultConnection` | Your NeonDB connection string |
   | `Jwt__Key` | A random 32+ character secret string |
   | `AllowedOrigins` | Your Vercel frontend URL (add after step below) |

5. Click **Deploy**. The Docker build will run automatically.
6. Note the Render URL (e.g. `https://recipenest-api.onrender.com`).

### Frontend → Vercel

1. Go to [vercel.com](https://vercel.com) → **New Project** → import your GitHub repo.
2. Set **Root Directory** to `recipenest-frontend`.
3. Add this environment variable in Vercel:

   | Key | Value |
   |---|---|
   | `VITE_API_URL` | `https://recipenest-api.onrender.com/api` |

4. Deploy. Note the Vercel URL (e.g. `https://recipenest.vercel.app`).

### Final CORS wiring

Go back to Render → your service → **Environment** and set:

```
AllowedOrigins = https://recipenest.vercel.app
```

Then **Manual Deploy → Deploy latest commit**. The backend will now accept requests from your Vercel frontend.
