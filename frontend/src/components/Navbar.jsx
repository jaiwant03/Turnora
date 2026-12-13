import { LogOut, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { USER_ROLES } from '../utils/constants';
import { TurnoraLogo } from './TurnoraLogo';

const SECTION_IDS = ['problem', 'how-it-works', 'features', 'security'];

export function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    if (user || location.pathname !== '/home') {
      setActiveSection('');
      return undefined;
    }

    const updateActiveSection = () => {
      const offset = 140;
      let current = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, [user, location.pathname]);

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
            <a
              href="/home#problem"
              className={`nav-link ${activeSection === 'problem' ? 'active' : ''}`}
            >
              Why TURNORA
            </a>
            <a
              href="/home#how-it-works"
              className={`nav-link ${activeSection === 'how-it-works' ? 'active' : ''}`}
            >
              How It Works
            </a>
            <a
              href="/home#features"
              className={`nav-link ${activeSection === 'features' ? 'active' : ''}`}
            >
              Features
            </a>
            <a
              href="/home#security"
              className={`nav-link ${activeSection === 'security' ? 'active' : ''}`}
            >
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
                className="badge badge-teal nav-desktop-only-auth"
                style={{ textTransform: 'none', letterSpacing: '0.01em' }}
              >
                {user.role === USER_ROLES.CLINIC_OWNER ? 'Clinic Owner' : 'Patient'}
              </span>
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
              <Link to="/login" className="btn btn-ghost btn-sm nav-desktop-only-auth">
                Sign In
              </Link>
              <Link to="/signup" className="btn btn-primary btn-sm nav-desktop-only-auth">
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
          <a
            href="/home#problem"
            className={`nav-link ${activeSection === 'problem' ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Why TURNORA
          </a>
          <a
            href="/home#how-it-works"
            className={`nav-link ${activeSection === 'how-it-works' ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            How It Works
          </a>
          <a
            href="/home#features"
            className={`nav-link ${activeSection === 'features' ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Features
          </a>
          <a
            href="/home#security"
            className={`nav-link ${activeSection === 'security' ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Security
          </a>
          <div className="mobile-drawer-actions">
            <Link
              to="/login"
              className="btn btn-ghost"
              onClick={() => setMenuOpen(false)}
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className="btn btn-primary"
              onClick={() => setMenuOpen(false)}
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
