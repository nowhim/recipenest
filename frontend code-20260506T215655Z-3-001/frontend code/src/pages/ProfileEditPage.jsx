import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { profileAPI } from '../services/api';

const CHEF_IMGS = [
  '/asset/chef1.jpg', '/asset/chef2 (1).jpg', '/asset/chef2 (2).jpg',
  '/asset/chef4.webp', '/asset/chef5.jpg', '/asset/chef7.jpg',
];

export default function ProfileEditPage() {
  const [form, setForm]       = useState({ name: '', bio: '', imageUrl: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving]   = useState(false);
  const [error, setError]     = useState('');
  const [success, setSuccess] = useState('');
  const navigate              = useNavigate();

  useEffect(() => {
    profileAPI.get()
      .then((p) => setForm({ name: p.name, bio: p.bio, imageUrl: p.imageUrl }))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  function handleChange(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  function pickAvatar(src)  { setForm({ ...form, imageUrl: window.location.origin + src }); }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(''); setSuccess('');
    setSaving(true);
    try {
      await profileAPI.update(form);
      setSuccess('Profile updated!');
      setTimeout(() => navigate('/dashboard'), 1000);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className="loader-wrap"><div className="loader" /></div>;

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <Link to="/dashboard" style={{ color: 'rgba(255,255,255,.5)', fontSize: '.85rem', fontWeight: 500, display: 'inline-block', marginBottom: '1rem' }}>
            ← Dashboard
          </Link>
          <h1>Edit Profile</h1>
          <p>Update your public chef profile.</p>
        </div>
      </div>

      <div className="container page" style={{ paddingTop: '2rem' }}>
        {error   && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', alignItems: 'start', maxWidth: 860 }}>

          {/* Left — avatar preview */}
          <div className="form-card" style={{ textAlign: 'center' }}>
            <div style={{ marginBottom: '1rem' }}>
              {form.imageUrl ? (
                <img
                  src={form.imageUrl}
                  alt="avatar"
                  onError={e => { e.currentTarget.style.display = 'none'; }}
                  style={{ width: 110, height: 110, borderRadius: '50%', objectFit: 'cover', border: '4px solid var(--primary)', margin: '0 auto', boxShadow: '0 0 0 6px rgba(224,123,57,.15)' }}
                />
              ) : (
                <div style={{ width: 110, height: 110, borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', fontSize: '2.5rem', color: '#fff', fontFamily: 'var(--font-head)' }}>
                  {form.name.charAt(0).toUpperCase() || '?'}
                </div>
              )}
            </div>
            <p style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 700, color: 'var(--dark-2)', marginBottom: '.25rem' }}>{form.name || 'Your Name'}</p>
            <p style={{ fontSize: '.8rem', color: 'var(--muted)' }}>Chef</p>

            <div className="divider" />

            <p style={{ fontSize: '.78rem', color: 'var(--muted)', marginBottom: '.5rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.04em' }}>Quick Avatars</p>
            <div className="img-picker-grid" style={{ justifyContent: 'center' }}>
              {CHEF_IMGS.map((src) => (
                <img
                  key={src} src={src} alt=""
                  onClick={() => pickAvatar(src)}
                  className={`img-picker-thumb${form.imageUrl === window.location.origin + src ? ' selected' : ''}`}
                />
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className="form-card">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Display Name</label>
                <input name="name" required value={form.name} onChange={handleChange} placeholder="Your chef name" />
              </div>
              <div className="form-group">
                <label>Bio</label>
                <textarea name="bio" value={form.bio} onChange={handleChange} style={{ minHeight: 120 }} placeholder="Tell visitors about your cooking style, specialties…" />
              </div>
              <div className="form-group">
                <label>Avatar URL</label>
                <input name="imageUrl" value={form.imageUrl} onChange={handleChange} placeholder="https://… or pick above" />
              </div>
              <div style={{ display: 'flex', gap: '.75rem', marginTop: '.5rem' }}>
                <button className="btn btn-primary" type="submit" disabled={saving}>
                  {saving ? 'Saving…' : 'Save Changes'}
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => navigate('/dashboard')}>
                  Cancel
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </>
  );
}
