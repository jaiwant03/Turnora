import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { ProtectedRoute } from '../components/ProtectedRoute';
import * as AuthContext from '../context/AuthContext';
import { USER_ROLES } from '../utils/constants';

describe('ProtectedRoute', () => {
  it('shows loading spinner while verifying session', () => {
    vi.spyOn(AuthContext, 'useAuth').mockReturnValue({
      user: null,
      loading: true
    });

    render(
      <MemoryRouter initialEntries={['/patient']}>
        <ProtectedRoute allowedRoles={[USER_ROLES.PATIENT]}>
          <div>Patient Content</div>
        </ProtectedRoute>
      </MemoryRouter>
    );

    expect(screen.getByText(/Verifying your session/i)).toBeInTheDocument();
  });

  it('redirects unauthenticated user to /login', () => {
    vi.spyOn(AuthContext, 'useAuth').mockReturnValue({
      user: null,
      loading: false
    });

    render(
      <MemoryRouter initialEntries={['/patient']}>
        <Routes>
          <Route path="/login" element={<div>Login Screen</div>} />
          <Route
            path="/patient"
            element={
              <ProtectedRoute allowedRoles={[USER_ROLES.PATIENT]}>
                <div>Patient Content</div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Login Screen')).toBeInTheDocument();
  });

  it('redirects wrong role to their own workspace', () => {
    vi.spyOn(AuthContext, 'useAuth').mockReturnValue({
      user: { _id: '1', name: 'Owner', role: USER_ROLES.CLINIC_OWNER },
      loading: false
    });

    render(
      <MemoryRouter initialEntries={['/patient']}>
        <Routes>
          <Route path="/clinic-desk" element={<div>Clinic Desk Screen</div>} />
          <Route
            path="/patient"
            element={
              <ProtectedRoute allowedRoles={[USER_ROLES.PATIENT]}>
                <div>Patient Content</div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Clinic Desk Screen')).toBeInTheDocument();
  });
});
