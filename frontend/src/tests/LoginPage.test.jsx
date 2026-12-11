import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import * as AuthContext from '../context/AuthContext';
import { LoginPage } from '../pages/LoginPage';
import { USER_ROLES } from '../utils/constants';

vi.mock('@react-oauth/google', () => ({
  GoogleLogin: () => <button type="button">Mock Google Sign-In</button>
}));

describe('LoginPage', () => {
  it('renders sign-in page for unauthenticated users', () => {
    vi.spyOn(AuthContext, 'useAuth').mockReturnValue({
      user: null,
      loading: false,
      setUser: vi.fn(),
      setOnboardingState: vi.fn(),
      logout: vi.fn()
    });

    render(
      <MemoryRouter initialEntries={['/login']}>
        <LoginPage />
      </MemoryRouter>
    );

    expect(screen.getByText(/Sign in to TURNORA/i)).toBeInTheDocument();
  });

  it('redirects authenticated patient directly to /patient', () => {
    vi.spyOn(AuthContext, 'useAuth').mockReturnValue({
      user: { _id: 'p1', name: 'Alice', role: USER_ROLES.PATIENT },
      loading: false,
      setUser: vi.fn(),
      setOnboardingState: vi.fn(),
      logout: vi.fn()
    });

    render(
      <MemoryRouter initialEntries={['/login']}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/patient" element={<div>Patient Portal</div>} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Patient Portal')).toBeInTheDocument();
  });
});
