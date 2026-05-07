import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { recipesAPI, chefsAPI } from '../services/api';

const FOOD_IMGS = [
  '/asset/food_21.png', '/asset/food_19.png', '/asset/food_31.png', '/asset/food_30.png',
  '/asset/food_28.png', '/asset/food_22.png', '/asset/food_25.png', '/asset/food_32.png',
  '/asset/food_24.png', '/asset/food_14.png', '/asset/food_16.png', '/asset/food_20.png',
  '/asset/food_15.png', '/asset/food_27.png', '/asset/food_18.png', '/asset/food_26.png',
  '/asset/food_29.png', '/asset/food_17.png',
];

const CHEF_IMGS = [
  '/asset/chef1.jpg',
  '/asset/chef2 (1).jpg',
  '/asset/chef2 (2).jpg',
  '/asset/chef4.webp',
  '/asset/chef5.jpg',
  '/asset/chef7.jpg',
  '/asset/chef_3461974.png',
];

export default function HomePage() {
  const { user } = useAuth();
  const [latestRecipes, setLatestRecipes] = useState([]);
  const [chefs, setChefs]                 = useState([]);
  const [loading, setLoading]             = useState(true);

  useEffect(() => {
    Promise.all([recipesAPI.getAll(), chefsAPI.getAll()])
      .then(([r, c]) => {
        setLatestRecipes(r.slice(0, 3));
        setChefs(c.slice(0, 4));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>

      {/* ── Hero ───────────────────────────────────────────────────────────── */}
      <div style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #2d2d44 100%)',
        color: '#fff',
        padding: '4rem 0',
        overflow: 'hidden',
      }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '3rem', alignItems: 'center' }}>

          {/* Left — text */}
          <div>
            <h1 style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(2rem, 5vw, 3.2rem)', marginBottom: '1rem', lineHeight: 1.2 }}>
              Welcome to <span style={{ color: 'var(--primary)' }}>RecipeNest</span>
            </h1>
            <p style={{ fontSize: '1.1rem', color: '#bbb', maxWidth: 480, marginBottom: '2rem', lineHeight: 1.7 }}>
              A platform where passionate chefs share their finest recipes with the world.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/recipes" className="btn btn-primary" style={{ padding: '.7rem 1.8rem' }}>Browse Recipes</Link>
              <Link to="/chefs" className="btn btn-outline" style={{ padding: '.7rem 1.8rem', borderColor: '#fff', color: '#fff' }}>
                Meet the Chefs
              </Link>
              {!user && (
                <Link to="/register" className="btn btn-outline" style={{ padding: '.7rem 1.8rem', borderColor: 'var(--primary)', color: 'var(--primary)' }}>
                  Join as Chef
                </Link>
              )}
            </div>
          </div>

          {/* Right — 2×2 food image collage */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, width: 260, flexShrink: 0 }}
               className="hero-collage">
            {[FOOD_IMGS[0], FOOD_IMGS[1], FOOD_IMGS[2], FOOD_IMGS[3]].map((src, i) => (
              <div key={i} style={{
                width: 120, height: 120, borderRadius: i === 0 ? '16px 4px 4px 4px' : i === 1 ? '4px 16px 4px 4px' : i === 2 ? '4px 4px 4px 16px' : '4px 4px 16px 4px',
                overflow: 'hidden', border: '3px solid rgba(255,255,255,0.12)',
              }}>
                <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* ── Why RecipeNest ─────────────────────────────────────────────────── */}
      <div className="container" style={{ padding: '4rem 1.2rem', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '1.8rem', marginBottom: '2.5rem', color: 'var(--dark)' }}>
          Why RecipeNest?
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
          {[
            { icon: '🍳', title: 'Chef Profiles',    desc: 'Every chef gets a personal portfolio page.' },
            { icon: '📖', title: 'Recipe Library',   desc: 'Browse hundreds of curated recipes.' },
            { icon: '🔒', title: 'Secure Dashboard', desc: 'JWT-secured chef management panel.' },
            { icon: '📱', title: 'Fully Responsive', desc: 'Works on any screen size.' },
          ].map((f) => (
            <div key={f.title} style={{ padding: '1.5rem', background: 'var(--white)', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)' }}>
              <div style={{ fontSize: '2.2rem', marginBottom: '.6rem' }}>{f.icon}</div>
              <h3 style={{ fontFamily: 'var(--font-head)', marginBottom: '.4rem' }}>{f.title}</h3>
              <p style={{ color: 'var(--muted)', fontSize: '.9rem' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── How It Works ───────────────────────────────────────────────────── */}
      <div style={{ background: 'var(--dark)', padding: '4rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '1.8rem', marginBottom: '2.5rem', color: '#fff' }}>
            How It Works
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem' }}>
            {[
              { step: '01', img: FOOD_IMGS[4],  title: 'Create an Account',    desc: 'Register in seconds and get your own chef profile page.' },
              { step: '02', img: FOOD_IMGS[5],  title: 'Add Your Recipes',     desc: 'Write up your recipes with ingredients and instructions.' },
              { step: '03', img: FOOD_IMGS[6],  title: 'Share with the World', desc: 'Your recipes go live instantly for everyone to discover.' },
            ].map((s) => (
              <div key={s.step} style={{ padding: '2rem 1.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ width: 80, height: 80, borderRadius: '50%', overflow: 'hidden', margin: '0 auto 1rem', border: '3px solid var(--primary)' }}>
                  <img src={s.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ fontSize: '.75rem', fontWeight: 700, letterSpacing: 2, color: 'var(--primary)', marginBottom: '.5rem' }}>STEP {s.step}</div>
                <h3 style={{ fontFamily: 'var(--font-head)', color: '#fff', marginBottom: '.5rem' }}>{s.title}</h3>
                <p style={{ color: '#aaa', fontSize: '.9rem', lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Latest Recipes ─────────────────────────────────────────────────── */}
      <div className="container" style={{ padding: '4rem 1.2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '1.8rem', color: 'var(--dark)' }}>Latest Recipes</h2>
          <Link to="/recipes" style={{ color: 'var(--primary)', fontWeight: 500, fontSize: '.95rem' }}>View all →</Link>
        </div>

        {loading ? (
          <div className="loader-wrap"><div className="loader" /></div>
        ) : latestRecipes.length === 0 ? (
          <p style={{ color: 'var(--muted)', textAlign: 'center', padding: '2rem 0' }}>No recipes yet — be the first to add one!</p>
        ) : (
          <div className="grid">
            {latestRecipes.map((r, i) => (
              <Link to="/recipes" key={r.id} className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div style={{ height: 180, overflow: 'hidden' }}>
                  <img
                    src={r.imageUrl || FOOD_IMGS[i % FOOD_IMGS.length]}
                    alt={r.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform .3s' }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={e => e.currentTarget.style.transform = ''}
                    onError={e => { e.currentTarget.src = FOOD_IMGS[i % FOOD_IMGS.length]; }}
                  />
                </div>
                <div style={{ padding: '1.2rem', flex: 1 }}>
                  <span className="badge" style={{ marginBottom: '.6rem', display: 'inline-block' }}>{r.chefName}</span>
                  <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.05rem', marginBottom: '.4rem', color: 'var(--dark)' }}>{r.title}</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '.85rem', lineHeight: 1.5 }}>
                    {r.ingredients.length > 90 ? r.ingredients.slice(0, 90) + '…' : r.ingredients}
                  </p>
                </div>
                <div style={{ padding: '.65rem 1.2rem', borderTop: '1px solid var(--border)', fontSize: '.8rem', color: 'var(--muted)' }}>
                  {new Date(r.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* ── Meet Our Chefs ─────────────────────────────────────────────────── */}
      {!loading && chefs.length > 0 && (
        <div style={{ background: 'var(--white)', padding: '4rem 0' }}>
          <div className="container">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
              <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '1.8rem', color: 'var(--dark)' }}>Meet Our Chefs</h2>
              <Link to="/chefs" style={{ color: 'var(--primary)', fontWeight: 500, fontSize: '.95rem' }}>See all chefs →</Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: '1.5rem' }}>
              {chefs.map((c, i) => (
                <Link to={`/chefs/${c.id}`} key={c.id} style={{ textDecoration: 'none' }}>
                  <div
                    style={{ background: 'var(--light)', borderRadius: 'var(--radius)', padding: '1.5rem', textAlign: 'center', boxShadow: 'var(--shadow)', transition: 'transform .2s, box-shadow .2s' }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,.14)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = 'var(--shadow)'; }}
                  >
                    <div style={{ width: 72, height: 72, borderRadius: '50%', margin: '0 auto .9rem', overflow: 'hidden', border: '3px solid var(--primary)' }}>
                      <img
                        src={c.imageUrl || CHEF_IMGS[i % CHEF_IMGS.length]}
                        alt={c.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={e => { e.currentTarget.src = CHEF_IMGS[i % CHEF_IMGS.length]; }}
                      />
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-head)', color: 'var(--dark)', marginBottom: '.3rem' }}>{c.name}</h3>
                    <p style={{ color: 'var(--muted)', fontSize: '.85rem', marginBottom: '.6rem', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                      {c.bio || 'Chef on RecipeNest'}
                    </p>
                    <span className="badge">{c.recipeCount} {c.recipeCount === 1 ? 'recipe' : 'recipes'}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Join CTA ───────────────────────────────────────────────────────── */}
      {!user && (
        <div style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dk) 100%)', padding: '4.5rem 0', textAlign: 'center' }}>
          {/* decorative food images */}
          {[FOOD_IMGS[7], FOOD_IMGS[8]].map((src, i) => (
            <img key={i} src={src} alt="" style={{
              position: 'absolute', top: '50%', transform: 'translateY(-50%)',
              [i === 0 ? 'left' : 'right']: '-30px',
              width: 180, height: 180, objectFit: 'cover', borderRadius: '50%',
              opacity: 0.18, pointerEvents: 'none',
            }} />
          ))}
          <div className="container" style={{ position: 'relative' }}>
            <h2 style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', color: '#fff', marginBottom: '.8rem' }}>
              Ready to share your recipes?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.05rem', maxWidth: 480, margin: '0 auto 2rem' }}>
              Join RecipeNest today and build your chef profile for free.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/register" className="btn" style={{ background: '#fff', color: 'var(--primary)', fontWeight: 600, padding: '.75rem 2rem' }}>
                Get Started Free
              </Link>
              <Link to="/login" className="btn btn-outline" style={{ borderColor: '#fff', color: '#fff', padding: '.75rem 2rem' }}>
                Sign In
              </Link>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
