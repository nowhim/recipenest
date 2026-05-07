// Base URL: reads VITE_API_URL env var (set in Vercel), falls back to localhost for dev.
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Attach JWT token from localStorage to every request that needs auth
function authHeaders() {
  const token = localStorage.getItem('token');
  return token
    ? { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }
    : { 'Content-Type': 'application/json' };
}

async function handleResponse(res) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

// ── Auth ────────────────────────────────────────────────────────────────────
export const authAPI = {
  register: (body) =>
    fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }).then(handleResponse),

  login: (body) =>
    fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }).then(handleResponse),
};

// ── Chefs ────────────────────────────────────────────────────────────────────
export const chefsAPI = {
  getAll: () =>
    fetch(`${BASE_URL}/chefs`).then(handleResponse),

  getById: (id) =>
    fetch(`${BASE_URL}/chefs/${id}`).then(handleResponse),
};

// ── Recipes ──────────────────────────────────────────────────────────────────
export const recipesAPI = {
  getAll: () =>
    fetch(`${BASE_URL}/recipes`).then(handleResponse),

  getById: (id) =>
    fetch(`${BASE_URL}/recipes/${id}`).then(handleResponse),

  getByChef: (chefId) =>
    fetch(`${BASE_URL}/recipes/chef/${chefId}`).then(handleResponse),

  create: (body) =>
    fetch(`${BASE_URL}/recipes`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(body),
    }).then(handleResponse),

  update: (id, body) =>
    fetch(`${BASE_URL}/recipes/${id}`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify(body),
    }).then(handleResponse),

  delete: (id) =>
    fetch(`${BASE_URL}/recipes/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    }).then((res) => {
      if (!res.ok) throw new Error('Delete failed');
    }),
};

// ── Profile ──────────────────────────────────────────────────────────────────
export const profileAPI = {
  get: () =>
    fetch(`${BASE_URL}/profile`, { headers: authHeaders() }).then(handleResponse),

  update: (body) =>
    fetch(`${BASE_URL}/profile`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify(body),
    }).then(handleResponse),
};
