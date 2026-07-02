import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user && user.isAdmin) {
      navigate('/admin/dashboard');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center" style={{ minHeight: 'calc(100vh - 70px)', padding: '2rem 1rem' }}>
      <div className="card" style={{ width: '100%', maxWidth: '450px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)', height: 'fit-content' }}>
        <div className="text-center" style={{ padding: '2rem', backgroundColor: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'rgba(15, 76, 58, 0.05)', marginBottom: '1.5rem', color: 'var(--color-primary)' }}>
            <Lock size={36} />
          </div>
          <h2 style={{ margin: 0, color: 'var(--color-text)', fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.025em' }}>Admin Portal</h2>
          <p className="text-muted text-sm mt-4">Securely manage your storefront inventory.</p>
        </div>
        
        <div style={{ padding: '2.5rem', backgroundColor: 'var(--color-surface)' }}>
          {error && (
            <div className="mb-4 p-4" style={{ backgroundColor: '#FEF2F2', color: '#991B1B', border: '1px solid #F87171', borderRadius: 'var(--radius-sm)', fontSize: '0.875rem', fontWeight: 500 }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-4 flex flex-col">
              <label htmlFor="email" className="font-bold mb-2 text-sm" style={{ color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Email Address</label>
              <input 
                type="email" 
                id="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required
                placeholder="admin@carthub.com"
                style={{ padding: '0.875rem', borderRadius: 'var(--radius-sm)' }}
              />
            </div>
            
            <div className="mb-8 flex flex-col">
              <label htmlFor="password" className="font-bold mb-2 text-sm" style={{ color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Password</label>
              <input 
                type="password" 
                id="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
                placeholder="••••••••"
                style={{ padding: '0.875rem', borderRadius: 'var(--radius-sm)' }}
              />
            </div>

            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{ width: '100%', padding: '1rem', fontSize: '1rem', fontWeight: 700, borderRadius: 'var(--radius-sm)' }}
              disabled={loading}
            >
              {loading ? 'Authenticating...' : 'Sign In'}
            </button>
            <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
              <Link to="/" className="text-sm font-bold text-muted" style={{ textDecoration: 'none' }}>
                &larr; Return to Storefront
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
