import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { chefsAPI } from '../services/api';
import RecipeCard from '../components/RecipeCard';

const CHEF_IMGS = [
  '/asset/chef1.jpg', '/asset/chef2 (1).jpg', '/asset/chef2 (2).jpg',
  '/asset/chef4.webp', '/asset/chef5.jpg', '/asset/chef7.jpg', '/asset/chef_3461974.png',
];

export default function ChefDetailPage() {
  const { id }                = useParams();
  const [chef, setChef]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');

  useEffect(() => {
    chefsAPI.getById(id)
      .then(setChef)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loader-wrap"><div className="loader" /></div>;
  if (error)   return <div className="container page"><div className="alert alert-error">{error}</div></div>;
  if (!chef)   return null;

  const avatarSrc = chef.imageUrl || CHEF_IMGS[chef.id % CHEF_IMGS.length];

  return (
    <>
      {/* Profile hero */}
      <div style={{
        background: 'linear-gradient(135deg, var(--dark-2) 0%, var(--dark-3) 100%)',
        color: '#fff', padding: '3.5rem 0 3rem',
      }}>
        <div className="container">
          <Link to="/chefs" style={{ color: 'rgba(255,255,255,.5)', fontSize: '.85rem', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '.3rem', marginBottom: '1.5rem' }}>
            ← All Chefs
          </Link>
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', flexShrink: 0 }}>
              <img
                src={avatarSrc}
                alt={chef.name}
                onError={e => { e.currentTarget.src = CHEF_IMGS[0]; }}
                style={{ width: 120, height: 120, borderRadius: '50%', objectFit: 'cover', border: '4px solid var(--primary)', boxShadow: '0 0 0 6px rgba(224,123,57,.2)' }}
              />
            </div>
            <div style={{ flex: 1, minWidth: 200 }}>
              <h1 style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', letterSpacing: '-.02em', lineHeight: 1.15, marginBottom: '.5rem' }}>
                {chef.name}
              </h1>
              {chef.bio && <p style={{ color: 'rgba(255,255,255,.65)', maxWidth: 520, lineHeight: 1.65, marginBottom: '1rem' }}>{chef.bio}</p>}
              <span className="badge" style={{ fontSize: '.8rem', padding: '.3rem .8rem' }}>
                {chef.recipes.length} {chef.recipes.length === 1 ? 'Recipe' : 'Recipes'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recipes */}
      <div className="container page" style={{ paddingTop: '2.5rem' }}>
        <h2 className="page-title">Recipes by {chef.name}</h2>

        {chef.recipes.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🍽️</div>
            <h3>No recipes yet</h3>
            <p>{chef.name} hasn't shared any recipes yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid">
            {chef.recipes.map((r) => <RecipeCard key={r.id} recipe={r} />)}
          </div>
        )}
      </div>
    </>
  );
}
