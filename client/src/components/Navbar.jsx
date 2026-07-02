import { useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { itemCount } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isAdminRoute = location.pathname.startsWith('/admin');

  useEffect(() => {
    if (user && user.isAdmin && !isAdminRoute) {
      logout();
    }
  }, [user, isAdminRoute, logout]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={{ borderBottom: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', position: 'sticky', top: 0, zIndex: 100 }}>
      <div className="flex items-center justify-between" style={{ height: '70px', padding: '0 1.5rem', maxWidth: '100%' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 700, fontSize: '1.5rem', fontFamily: 'var(--font-heading)', color: 'var(--color-primary)' }}>
          <img src="/CartHub_Logo.png" alt="CartHub Logo" style={{ height: '40px' }} />
          CartHub
        </Link>

        <div className="flex items-center gap-4">
          {user && user.isAdmin && isAdminRoute ? (
            <div className="flex items-center gap-4">
              <Link to="/admin/dashboard" className="text-sm font-bold" style={{ color: 'var(--color-primary)' }}>Dashboard</Link>
              <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-muted">
                <LogOut size={18} /> Logout
              </button>
            </div>
          ) : !isAdminRoute && (
            <Link to="/admin" className="text-sm font-bold text-muted mr-4" style={{ textDecoration: 'none' }}>
              Admin Login
            </Link>
          )}

          {!isAdminRoute && (
            <Link to="/cart" style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text)', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)', transition: 'background-color 0.2s', backgroundColor: 'var(--color-bg)' }} className="cart-link-hover">
              <span className="font-bold text-sm">Cart</span>
              <div style={{ position: 'relative' }}>
                <ShoppingBag size={24} />
              {itemCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-5px',
                  right: '-10px',
                  backgroundColor: 'var(--color-primary)',
                  color: 'white',
                  fontSize: '0.75rem',
                  fontWeight: 'bold',
                  borderRadius: '9999px',
                  minWidth: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0 4px'
                }}>
                  {itemCount}
                </span>
              )}
              </div>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
