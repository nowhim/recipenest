import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AUTH_ROUTES = ['/login', '/register'];

export default function Footer() {
  const { pathname } = useLocation();
  const { user }     = useAuth();

  if (AUTH_ROUTES.includes(pathname)) return null;

  return (
    <footer style={{
      background: 'var(--dark)',
      color: 'rgba(255,255,255,.55)',
      borderTop: '1px solid rgba(255,255,255,.07)',
      padding: '3.5rem 0 0',
      fontFamily: 'var(--font-body)',
      fontSize: '.9rem',
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr',
          gap: '2.5rem',
          paddingBottom: '3rem',
        }}>

          {/* Brand column */}
          <div>
            <Link to="/" style={{ fontFamily: 'var(--font-head)', fontSize: '1.55rem', fontWeight: 700, color: 'var(--primary)', display: 'inline-block', marginBottom: '.75rem' }}>
              RecipeNest
            </Link>
            <p style={{ lineHeight: 1.7, maxWidth: 300, color: 'rgba(255,255,255,.45)', fontSize: '.88rem' }}>
              A community platform where passionate chefs share their finest recipes with the world.
            </p>
            <div style={{ display: 'flex', gap: '.6rem', marginTop: '1.25rem' }}>
              {['🍴', '🧑‍🍳', '📖'].map((emoji, i) => (
                <span key={i} style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: 'rgba(255,255,255,.07)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '.95rem', cursor: 'default',
                  border: '1px solid rgba(255,255,255,.08)',
                }}>
                  {emoji}
                </span>
              ))}
            </div>
          </div>

          {/* Explore column */}
          <div>
            <p style={{ color: '#fff', fontWeight: 600, fontSize: '.8rem', letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              Explore
            </p>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '.6rem' }}>
              {[
                { to: '/recipes', label: 'All Recipes' },
                { to: '/chefs',   label: 'Our Chefs'   },
              ].map(({ to, label }) => (
                <Link
                  key={to} to={to}
                  style={{ color: 'rgba(255,255,255,.5)', transition: 'color .18s' }}
                  onMouseEnter={e => { e.currentTarget.style.color = 'var(--primary)'; }}
                  onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,.5)'; }}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Account column */}
          <div>
            <p style={{ color: '#fff', fontWeight: 600, fontSize: '.8rem', letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              Account
            </p>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '.6rem' }}>
              {user ? (
                <>
                  {[
                    { to: '/dashboard',    label: 'Dashboard'    },
                    { to: '/add-recipe',   label: 'Add Recipe'   },
                    { to: '/profile-edit', label: 'Edit Profile' },
                  ].map(({ to, label }) => (
                    <Link
                      key={to} to={to}
                      style={{ color: 'rgba(255,255,255,.5)', transition: 'color .18s' }}
                      onMouseEnter={e => { e.currentTarget.style.color = 'var(--primary)'; }}
                      onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,.5)'; }}
                    >
                      {label}
                    </Link>
                  ))}
                </>
              ) : (
                <>
                  {[
                    { to: '/login',    label: 'Sign In'     },
                    { to: '/register', label: 'Join Free'   },
                  ].map(({ to, label }) => (
                    <Link
                      key={to} to={to}
                      style={{ color: 'rgba(255,255,255,.5)', transition: 'color .18s' }}
                      onMouseEnter={e => { e.currentTarget.style.color = 'var(--primary)'; }}
                      onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,.5)'; }}
                    >
                      {label}
                    </Link>
                  ))}
                </>
              )}
            </nav>
          </div>

        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,.07)',
          padding: '1.25rem 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '.75rem',
          fontSize: '.82rem',
          color: 'rgba(255,255,255,.3)',
        }}>
          <span>© {new Date().getFullYear()} RecipeNest. All rights reserved.</span>
          <span>Made with 🧡 for food lovers</span>
        </div>
      </div>
    </footer>
  );
}
