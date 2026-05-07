import { useState, useEffect } from 'react';
import { chefsAPI } from '../services/api';
import ChefCard from '../components/ChefCard';

function SkeletonGrid() {
  return (
    <div className="grid">
      {Array.from({ length: 8 }).map((_, i) => (
        <div className="skeleton-card" key={i}>
          <div className="skeleton skeleton-img" />
          <div style={{ padding: '1rem' }}>
            <div className="skeleton skeleton-line-lg" />
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line-sm" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ChefsPage() {
  const [chefs, setChefs]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');
  const [search, setSearch]   = useState('');

  useEffect(() => {
    chefsAPI.getAll()
      .then(setChefs)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = chefs.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '.85rem', letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: '.5rem' }}>
            The Community
          </p>
          <h1>Our Chefs</h1>
          <p>Meet the talented cooks sharing their recipes on RecipeNest.</p>
        </div>
      </div>

      <div className="container page" style={{ paddingTop: 0 }}>
        {error && <div className="alert alert-error">{error}</div>}

        <div className="filter-bar">
          <span style={{ fontSize: '.88rem', fontWeight: 600, color: 'var(--text-2)', flexShrink: 0 }}>🔍</span>
          <input
            placeholder="Search by chef name…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span className="filter-count">
            {loading ? '—' : `${filtered.length} chef${filtered.length !== 1 ? 's' : ''}`}
          </span>
        </div>

        {loading ? (
          <SkeletonGrid />
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">👨‍🍳</div>
            <h3>No chefs found</h3>
            <p>Try a different search term.</p>
          </div>
        ) : (
          <div className="grid">
            {filtered.map((c, i) => <ChefCard key={c.id} chef={c} index={i} />)}
          </div>
        )}
      </div>
    </>
  );
}
