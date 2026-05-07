import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { recipesAPI } from '../services/api';

const FOOD_IMGS = [
  '/asset/food_21.png', '/asset/food_19.png', '/asset/food_31.png', '/asset/food_30.png',
  '/asset/food_28.png', '/asset/food_22.png', '/asset/food_25.png', '/asset/food_32.png',
  '/asset/food_24.png', '/asset/food_14.png', '/asset/food_16.png', '/asset/food_20.png',
];

export default function EditRecipePage() {
  const { id }   = useParams();
  const navigate = useNavigate();

  const [form, setForm]       = useState({ title: '', imageUrl: '', ingredients: '', instructions: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving]   = useState(false);

  useEffect(() => {
    recipesAPI.getById(id)
      .then((r) => setForm({ title: r.title, imageUrl: r.imageUrl, ingredients: r.ingredients, instructions: r.instructions }))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  function handleChange(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  function pickImg(src)    { setForm({ ...form, imageUrl: window.location.origin + src }); }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(''); setSaving(true);
    try {
      await recipesAPI.update(id, form);
      navigate('/dashboard');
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
          <h1>Edit Recipe</h1>
          <p>Update your recipe details below.</p>
        </div>
      </div>

      <div className="container page" style={{ paddingTop: '2rem' }}>
        {error && <div className="alert alert-error">{error}</div>}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '2rem', alignItems: 'start', maxWidth: 920 }}>

          {/* Left — image picker */}
          <div className="form-card">
            <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.05rem', marginBottom: '1.1rem', color: 'var(--dark-2)' }}>
              Recipe Image <span style={{ color: '#e53935' }}>*</span>
            </h3>

            <div style={{
              height: 180, borderRadius: 'var(--radius)', overflow: 'hidden',
              background: 'var(--surface-3)', marginBottom: '1rem',
              border: '2px dashed var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {form.imageUrl ? (
                <img src={form.imageUrl} alt="preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => { e.currentTarget.style.display = 'none'; }} />
              ) : (
                <div style={{ textAlign: 'center', color: 'var(--muted)' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '.4rem' }}>🖼️</div>
                  <p style={{ fontSize: '.82rem' }}>Pick or paste an image</p>
                </div>
              )}
            </div>

            <div className="form-group">
              <label>Image URL</label>
              <input name="imageUrl" required value={form.imageUrl} onChange={handleChange} placeholder="Paste any image URL…" />
            </div>

            <div className="divider-text">or pick a sample</div>

            <div className="img-picker-grid">
              {FOOD_IMGS.map((src) => (
                <img
                  key={src} src={src} alt=""
                  onClick={() => pickImg(src)}
                  className={`img-picker-thumb${form.imageUrl === window.location.origin + src ? ' selected' : ''}`}
                />
              ))}
            </div>
          </div>

          {/* Right — recipe details */}
          <div className="form-card">
            <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.05rem', marginBottom: '1.1rem', color: 'var(--dark-2)' }}>
              Recipe Details
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title</label>
                <input name="title" required value={form.title} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Ingredients</label>
                <textarea name="ingredients" required value={form.ingredients} onChange={handleChange} style={{ minHeight: 130 }} />
              </div>
              <div className="form-group">
                <label>Instructions</label>
                <textarea name="instructions" required value={form.instructions} onChange={handleChange} style={{ minHeight: 160 }} />
              </div>
              <div style={{ display: 'flex', gap: '.75rem', marginTop: '.25rem' }}>
                <button className="btn btn-primary" type="submit" disabled={saving}>
                  {saving ? 'Saving…' : 'Update Recipe'}
                </button>
                <Link to="/dashboard" className="btn btn-ghost">Cancel</Link>
              </div>
            </form>
          </div>

        </div>
      </div>
    </>
  );
}
