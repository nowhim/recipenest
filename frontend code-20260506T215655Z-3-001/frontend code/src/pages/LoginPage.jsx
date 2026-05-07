import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [form, setForm]       = useState({ email: '', password: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const { login }             = useAuth();
  const navigate              = useNavigate();

  function handleChange(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const data = await authAPI.login(form);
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
        <img src="/asset/food_25.png" alt="" />
        <div className="auth-panel-image-overlay">
          <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '2rem', marginBottom: '.75rem', lineHeight: 1.2 }}>
            Welcome back, Chef
          </h2>
          <p style={{ color: 'rgba(255,255,255,.7)', fontSize: '1rem', maxWidth: 300, lineHeight: 1.6 }}>
            Your recipes are waiting. Log in to manage your culinary portfolio.
          </p>
        </div>
      </div>

      {/* Right form panel */}
      <div className="auth-panel">
        <div className="auth-box fade-up">
          <div style={{ marginBottom: '2rem' }}>
            <Link to="/" style={{ fontFamily: 'var(--font-head)', fontSize: '1.3rem', color: 'var(--primary)', fontWeight: 700 }}>
              RecipeNest
            </Link>
            <h2 style={{ marginTop: '1.5rem' }}>Sign in</h2>
            <p className="subtitle">Don't have an account? <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 600 }}>Create one free</Link></p>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email address</label>
              <input name="email" type="email" required value={form.email} onChange={handleChange} placeholder="you@email.com" />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input name="password" type="password" required value={form.password} onChange={handleChange} placeholder="••••••••" />
            </div>
            <button className="btn btn-primary btn-block btn-lg" type="submit" disabled={loading} style={{ marginTop: '.5rem' }}>
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
