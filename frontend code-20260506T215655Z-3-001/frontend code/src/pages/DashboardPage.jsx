import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { recipesAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import RecipeCard from '../components/RecipeCard';

export default function DashboardPage() {
  const { user }              = useAuth();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');
  const [msg, setMsg]         = useState('');

  function load() {
    setLoading(true);
    recipesAPI.getByChef(user.chefId)
      .then(setRecipes)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => { load(); }, []);

  async function handleDelete(id) {
    if (!window.confirm('Delete this recipe?')) return;
    try {
      await recipesAPI.delete(id);
      setMsg('Recipe deleted.');
      load();
    } catch (e) {
      setError(e.message);
    }
  }

  const newest = recipes[0]
    ? new Date(recipes[0].createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : '—';

  return (
    <>
      {/* Header */}
      <div className="dashboard-header">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <p style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '.82rem', letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: '.3rem' }}>
                Chef Dashboard
              </p>
              <h1>Welcome, {user?.name}</h1>
              <p>Manage your recipes and public profile.</p>
            </div>
            <div style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap' }}>
              <Link to="/add-recipe"   className="btn btn-primary">+ Add Recipe</Link>
              <Link to="/profile-edit" className="btn btn-ghost" style={{ borderColor: 'rgba(255,255,255,.25)', color: '#fff' }}>Edit Profile</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: '4rem' }}>

        {/* Stats strip */}
        <div className="stats-strip fade-up">
          <div className="stat-card">
            <div className="stat-val">{loading ? '—' : recipes.length}</div>
            <div className="stat-lbl">Total Recipes</div>
          </div>
          <div className="stat-card">
            <div className="stat-val" style={{ fontSize: '1.2rem', paddingTop: '.3rem' }}>{newest}</div>
            <div className="stat-lbl">Last Published</div>
          </div>
          <div className="stat-card">
            <div className="stat-val" style={{ fontSize: '1.4rem' }}>✓</div>
            <div className="stat-lbl">Profile Live</div>
          </div>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {msg   && <div className="alert alert-success">{msg}</div>}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <h2 className="page-title" style={{ margin: 0 }}>My Recipes</h2>
          <Link to="/add-recipe" className="btn btn-outline btn-sm">+ New Recipe</Link>
        </div>

        {loading ? (
          <div className="loader-wrap"><div className="loader" /></div>
        ) : recipes.length === 0 ? (
          <div className="empty-state" style={{ background: 'var(--surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
            <div className="empty-icon">📝</div>
            <h3>No recipes yet</h3>
            <p>Start building your culinary portfolio by adding your first recipe.</p>
            <Link to="/add-recipe" className="btn btn-primary" style={{ marginTop: '1.25rem' }}>Add Your First Recipe</Link>
          </div>
        ) : (
          <div className="grid">
            {recipes.map((r) => (
              <RecipeCard key={r.id} recipe={r} showActions onDelete={handleDelete} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
