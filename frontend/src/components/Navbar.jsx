import { LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { USER_ROLES } from '../utils/constants';
import { TurnoraLogo } from './TurnoraLogo';

export function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const dashboardPath =
    user?.role === USER_ROLES.CLINIC_OWNER ? '/clinic-desk' : '/patient';

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/home" aria-label="TURNORA Home">
          <TurnoraLogo size={36} variant="light" />
        </Link>

        {!user && (
          <nav className="nav-links" aria-label="Primary navigation">
            <a href="/home#problem" className="nav-link">
              Why TURNORA
            </a>
            <a href="/home#how-it-works" className="nav-link">
              How It Works
            </a>
            <a href="/home#features" className="nav-link">
              Features
            </a>
            <a href="/home#security" className="nav-link">
              Security
            </a>
          </nav>
        )}

        <div className="nav-actions">
          {user ? (
            <>
              <Link to={dashboardPath} className="btn btn-secondary btn-sm">
                {user.role === USER_ROLES.CLINIC_OWNER ? 'Clinic Desk' : 'My Queue'}
              </Link>
              <span
                style={{
                  fontSize: '0.86rem',
                  fontWeight: 600,
                  color: 'var(--text-secondary)'
                }}
              >
                {user.name}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="btn btn-ghost btn-sm"
                aria-label="Sign out"
              >
                <LogOut size={15} />
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">
                Sign In
              </Link>
              <Link to="/signup" className="btn btn-primary btn-sm">
                Get Started
              </Link>
              <button
                type="button"
                className="mobile-menu-btn"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((v) => !v)}
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </>
          )}
        </div>
      </div>

      {!user && (
        <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
          <a href="/home#problem" className="nav-link" onClick={() => setMenuOpen(false)}>
            Why TURNORA
          </a>
          <a href="/home#how-it-works" className="nav-link" onClick={() => setMenuOpen(false)}>
            How It Works
          </a>
          <a href="/home#features" className="nav-link" onClick={() => setMenuOpen(false)}>
            Features
          </a>
          <a href="/home#security" className="nav-link" onClick={() => setMenuOpen(false)}>
            Security
          </a>
        </div>
      )}
    </header>
  );
}
