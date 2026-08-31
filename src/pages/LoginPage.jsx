import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const redirectPath = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const user = await login({ email, password });
      if (user.role === 'ADMIN') {
        navigate('/admin');
      } else if (user.role === 'DELIVERY_PARTNER') {
        navigate('/delivery/dashboard');
      } else {
        navigate(redirectPath);
      }
    } catch (err) {
      console.error("Login error", err);
      setError(err.response?.data?.message || 'Invalid email or password credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const fillQuickLogin = (demoEmail, demoPass) => {
    setEmail(demoEmail);
    setPassword(demoPass);
  };

  return (
    <div style={{ maxWidth: '440px', margin: '3rem auto 0' }}>
      <div className="card" style={{ padding: '2.5rem 2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--text-color)' }}>Welcome Back</h1>
          <p style={{ color: 'var(--muted-color)', fontSize: '0.9rem', marginTop: '0.25rem' }}>Sign in to your ShopSphere account</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-control"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn btn-primary btn-block"
            style={{ padding: '0.85rem', marginTop: '1rem' }}
          >
            {submitting ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        {/* Demo Accounts Quick Login */}
        <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)', textAlign: 'center' }}>
          <p style={{ fontSize: '0.75rem', color: 'var(--muted-color)', fontWeight: '600', marginBottom: '0.75rem' }}>
            QUICK DEMO CREDENTIALS (FOR INTERVIEW TESTING)
          </p>
          <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => fillQuickLogin('john@example.com', 'user123')}
              className="btn btn-sm btn-outline"
              style={{ fontSize: '0.75rem' }}
            >
              👤 Customer
            </button>
            <button
              onClick={() => fillQuickLogin('delivery@shopsphere.com', 'delivery123')}
              className="btn btn-sm btn-outline"
              style={{ fontSize: '0.75rem', borderColor: '#f59e0b', color: '#f59e0b' }}
            >
              🛵 Delivery Partner
            </button>
            <button
              onClick={() => fillQuickLogin('admin@shopsphere.com', 'admin123')}
              className="btn btn-sm btn-outline"
              style={{ fontSize: '0.75rem', borderColor: 'var(--primary-color)', color: 'var(--primary-color)' }}
            >
              ⚡ Admin
            </button>
          </div>
        </div>

        <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem', color: 'var(--muted-color)' }}>
          Don't have an account? <Link to="/register" style={{ color: 'var(--primary-color)', fontWeight: '600' }}>Register here</Link>
        </div>
      </div>
    </div>
  );
};
