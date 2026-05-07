import { Link } from 'react-router-dom';

const CHEF_IMGS = [
  '/asset/chef1.jpg', '/asset/chef2 (1).jpg', '/asset/chef2 (2).jpg',
  '/asset/chef4.webp', '/asset/chef5.jpg', '/asset/chef7.jpg', '/asset/chef_3461974.png',
];

export default function ChefCard({ chef, index = 0 }) {
  const fallback = CHEF_IMGS[index % CHEF_IMGS.length];

  return (
    <Link to={`/chefs/${chef.id}`} style={{ textDecoration: 'none', display: 'block' }}>
      <div className="card" style={{ overflow: 'hidden', cursor: 'pointer' }}>
        {/* Image with overlay */}
        <div style={{ position: 'relative', height: 200, overflow: 'hidden', flexShrink: 0 }}>
          <img
            src={chef.imageUrl || fallback}
            alt={chef.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform .4s ease' }}
            onError={e => { e.currentTarget.src = fallback; }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.07)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
          />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to top, rgba(15,15,26,.7) 0%, transparent 55%)',
            pointerEvents: 'none',
          }} />
          <span className="badge" style={{
            position: 'absolute', top: 12, right: 12,
          }}>
            {chef.recipeCount} {chef.recipeCount === 1 ? 'recipe' : 'recipes'}
          </span>
        </div>

        {/* Body */}
        <div style={{ padding: '1.1rem 1.25rem 1.3rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '.4rem' }}>
          <h3 style={{
            fontFamily: 'var(--font-head)', fontSize: '1.1rem', fontWeight: 700,
            color: 'var(--dark-2)', letterSpacing: '-.01em',
          }}>
            {chef.name}
          </h3>
          <p style={{
            color: 'var(--muted)', fontSize: '.86rem', lineHeight: 1.55, flex: 1,
            display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
          }}>
            {chef.bio || 'Passionate chef on RecipeNest.'}
          </p>
          <div style={{ marginTop: '.6rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '.8rem', color: 'var(--primary)', fontWeight: 600 }}>View Profile →</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
