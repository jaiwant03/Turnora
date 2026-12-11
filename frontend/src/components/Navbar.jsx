import { LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { USER_ROLES } from '../utils/constants';
import { TurnoraLogo } from './TurnoraLogo';

export function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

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
          <TurnoraLogo size={34} />
        </Link>

        {!user && (
          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#problem" className="nav-link">
              Why TURNORA
            </a>
            <a href="#how-it-works" className="nav-link">
              How It Works
            </a>
            <a href="#features" className="nav-link">
              Features
            </a>
            <a href="#security" className="nav-link">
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
                  color: 'var(--text-secondary)',
                  display: 'none'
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
            </>
          )}
        </div>
      </div>
    </header>
  );
}
