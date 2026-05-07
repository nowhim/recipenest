import { useState, useEffect } from 'react';
import { recipesAPI } from '../services/api';
import RecipeCard from '../components/RecipeCard';

function SkeletonGrid() {
  return (
    <div className="grid">
      {Array.from({ length: 6 }).map((_, i) => (
        <div className="skeleton-card" key={i}>
          <div className="skeleton skeleton-img" />
          <div style={{ padding: '1rem' }}>
            <div className="skeleton skeleton-line-lg" />
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line-sm" />
            <div className="skeleton skeleton-line" style={{ marginTop: 16 }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function RecipesPage() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');
  const [search, setSearch]   = useState('');
  const [sortBy, setSortBy]   = useState('newest');

  useEffect(() => {
    recipesAPI.getAll()
      .then(setRecipes)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const processed = [...recipes]
    .filter((r) =>
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.chefName.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
      if (sortBy === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt);
      if (sortBy === 'title')  return a.title.localeCompare(b.title);
      return 0;
    });

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '.85rem', letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: '.5rem' }}>
            The Cookbook
          </p>
          <h1>All Recipes</h1>
          <p>Discover dishes crafted by our community of passionate chefs.</p>
        </div>
      </div>

      <div className="container page" style={{ paddingTop: 0 }}>
        {error && <div className="alert alert-error">{error}</div>}

        <div className="filter-bar">
          <span style={{ fontSize: '.88rem', fontWeight: 600, color: 'var(--text-2)', flexShrink: 0 }}>🔍</span>
          <input
            placeholder="Search by recipe or chef name…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="title">Title A–Z</option>
          </select>
          <span className="filter-count">
            {loading ? '—' : `${processed.length} result${processed.length !== 1 ? 's' : ''}`}
          </span>
        </div>

        {loading ? (
          <SkeletonGrid />
        ) : processed.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🍳</div>
            <h3>No recipes found</h3>
            <p>Try adjusting your search or be the first to add a recipe!</p>
          </div>
        ) : (
          <div className="grid">
            {processed.map((r) => <RecipeCard key={r.id} recipe={r} />)}
          </div>
        )}
      </div>
    </>
  );
}
