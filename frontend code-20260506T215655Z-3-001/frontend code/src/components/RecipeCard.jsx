import { useState } from 'react';
import { Link } from 'react-router-dom';

const FALLBACK = [
  '/asset/food_21.png', '/asset/food_19.png', '/asset/food_31.png', '/asset/food_30.png',
  '/asset/food_28.png', '/asset/food_22.png', '/asset/food_25.png', '/asset/food_32.png',
];

export default function RecipeCard({ recipe, showActions, onDelete }) {
  const [expanded, setExpanded] = useState(false);
  const imgSrc   = recipe.imageUrl || FALLBACK[recipe.id % FALLBACK.length];
  const needsToggle = recipe.instructions?.length > 110;

  function handleShare() {
    navigator.clipboard.writeText(`${window.location.origin}/recipes/${recipe.id}`)
      .then(() => alert('Link copied to clipboard!'));
  }

  return (
    <div className="card fade-up">
      {/* Image */}
      <div style={{ position: 'relative', height: 195, overflow: 'hidden', flexShrink: 0 }}>
        <img
          src={imgSrc}
          alt={recipe.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform .4s ease' }}
          onError={e => { e.currentTarget.src = FALLBACK[recipe.id % FALLBACK.length]; }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.07)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(15,15,26,.55) 0%, transparent 50%)',
          pointerEvents: 'none',
        }} />
        <div style={{ position: 'absolute', bottom: 10, left: 12 }}>
          <span className="badge">{recipe.chefName}</span>
        </div>
        <div style={{
          position: 'absolute', top: 10, right: 10,
          background: 'rgba(15,15,26,.55)', borderRadius: 'var(--radius-full)',
          padding: '.2rem .5rem', fontSize: '.72rem', color: 'rgba(255,255,255,.8)',
          backdropFilter: 'blur(4px)',
        }}>
          {new Date(recipe.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '1.1rem 1.25rem', display: 'flex', flexDirection: 'column', gap: '.5rem', flex: 1 }}>
        <h3 style={{
          fontFamily: 'var(--font-head)', fontSize: '1.05rem', fontWeight: 700,
          color: 'var(--dark-2)', letterSpacing: '-.01em', lineHeight: 1.3,
        }}>
          {recipe.title}
        </h3>

        <p style={{ fontSize: '.8rem', color: 'var(--primary)', fontWeight: 600 }}>
          By <Link to={`/chefs/${recipe.chefId}`} style={{ color: 'var(--primary)' }}>{recipe.chefName}</Link>
        </p>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '.6rem', marginTop: '.2rem' }}>
          <p style={{ fontSize: '.78rem', fontWeight: 700, color: 'var(--text-2)', marginBottom: '.25rem', textTransform: 'uppercase', letterSpacing: '.05em' }}>
            Ingredients
          </p>
          <p style={{ fontSize: '.85rem', color: 'var(--muted)', lineHeight: 1.55 }}>{recipe.ingredients}</p>
        </div>

        <div>
          <p style={{ fontSize: '.78rem', fontWeight: 700, color: 'var(--text-2)', marginBottom: '.25rem', textTransform: 'uppercase', letterSpacing: '.05em' }}>
            Instructions
          </p>
          <p style={{ fontSize: '.85rem', color: 'var(--text)', lineHeight: 1.6 }}>
            {expanded || !needsToggle
              ? recipe.instructions
              : recipe.instructions?.slice(0, 110) + '…'}
          </p>
          {needsToggle && (
            <button
              onClick={() => setExpanded(!expanded)}
              style={{
                background: 'none', border: 'none', color: 'var(--primary)',
                cursor: 'pointer', fontSize: '.82rem', padding: '.2rem 0',
                fontFamily: 'var(--font-body)', fontWeight: 600,
              }}
            >
              {expanded ? 'Show less ↑' : 'Read more ↓'}
            </button>
          )}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap', marginTop: 'auto', paddingTop: '.75rem', borderTop: '1px solid var(--border)' }}>
          <button onClick={handleShare} className="btn btn-ghost btn-sm">Share</button>
          {showActions && (
            <>
              <Link to={`/edit-recipe/${recipe.id}`} className="btn btn-primary btn-sm">Edit</Link>
              <button onClick={() => onDelete(recipe.id)} className="btn btn-danger btn-sm">Delete</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
