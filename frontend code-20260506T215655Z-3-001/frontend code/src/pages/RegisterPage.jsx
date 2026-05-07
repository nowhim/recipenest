import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const CHEF_IMGS = [
  '/asset/chef1.jpg', '/asset/chef2 (1).jpg', '/asset/chef2 (2).jpg',
  '/asset/chef4.webp', '/asset/chef5.jpg', '/asset/chef7.jpg',
];

export default function RegisterPage() {
  const [form, setForm]       = useState({ email: '', password: '', name: '', bio: '', imageUrl: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const { login }             = useAuth();
  const navigate              = useNavigate();

  function handleChange(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  function pickAvatar(src)  { setForm({ ...form, imageUrl: window.location.origin + src }); }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const data = await authAPI.register(form);
      login(data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-layout">
      {/* Left image panel */}
      <div className="auth-panel-image">
        <img src="/asset/food_31.png" alt="" />
        <div className="auth-panel-image-overlay">
          <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '2rem', marginBottom: '.75rem', lineHeight: 1.2 }}>
            Share your passion for food
          </h2>
          <p style={{ color: 'rgba(255,255,255,.7)', fontSize: '1rem', maxWidth: 300, lineHeight: 1.6 }}>
            Join hundreds of chefs already sharing their finest recipes on RecipeNest.
          </p>
          <div style={{ display: 'flex', gap: '.5rem', marginTop: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            {['/asset/food_19.png', '/asset/food_22.png', '/asset/food_28.png'].map((src, i) => (
              <img key={i} src={src} alt="" style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(255,255,255,.4)' }} />
            ))}
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="auth-panel" style={{ overflowY: 'auto' }}>
        <div className="auth-box fade-up">
          <div style={{ marginBottom: '1.75rem' }}>
            <Link to="/" style={{ fontFamily: 'var(--font-head)', fontSize: '1.3rem', color: 'var(--primary)', fontWeight: 700 }}>
              RecipeNest
            </Link>
            <h2 style={{ marginTop: '1.5rem' }}>Create your account</h2>
            <p className="subtitle">Already a chef? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>Sign in</Link></p>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1rem' }}>
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label>Full Name</label>
                <input name="name" required value={form.name} onChange={handleChange} placeholder="Gordon Ramsay" />
              </div>
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label>Email</label>
                <input name="email" type="email" required value={form.email} onChange={handleChange} placeholder="chef@email.com" />
              </div>
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label>Password</label>
                <input name="password" type="password" required minLength={6} value={form.password} onChange={handleChange} placeholder="Min 6 characters" />
              </div>
            </div>

            <div className="form-group">
              <label>Bio <span style={{ color: 'var(--muted)', fontWeight: 400, textTransform: 'none' }}>(optional)</span></label>
              <textarea name="bio" value={form.bio} onChange={handleChange} placeholder="Tell us about your cooking style…" style={{ minHeight: 80 }} />
            </div>

            <div className="form-group">
              <label>Profile Avatar <span style={{ color: 'var(--muted)', fontWeight: 400, textTransform: 'none' }}>(optional)</span></label>
              <input name="imageUrl" value={form.imageUrl} onChange={handleChange} placeholder="Paste URL or pick below…" />
              <div style={{ display: 'flex', gap: 8, marginTop: '.6rem', flexWrap: 'wrap' }}>
                {CHEF_IMGS.map((src) => (
                  <img
                    key={src} src={src} alt=""
                    onClick={() => pickAvatar(src)}
                    className={`img-picker-thumb${form.imageUrl === window.location.origin + src ? ' selected' : ''}`}
                  />
                ))}
              </div>
              {form.imageUrl && (
                <div style={{ marginTop: '.6rem', display: 'flex', alignItems: 'center', gap: '.75rem' }}>
                  <img src={form.imageUrl} alt="preview" style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--primary)' }} onError={e => { e.currentTarget.style.display = 'none'; }} />
                  <span style={{ fontSize: '.82rem', color: 'var(--muted)' }}>Avatar preview</span>
                </div>
              )}
            </div>

            <button className="btn btn-primary btn-block btn-lg" type="submit" disabled={loading} style={{ marginTop: '.25rem' }}>
              {loading ? 'Creating account…' : 'Create Account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
