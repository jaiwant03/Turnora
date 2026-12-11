import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { fetchCurrentUser, logoutUser } from '../services/authService';
import { disconnectSocket } from '../services/socket';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [onboardingState, setOnboardingState] = useState(null);

  const refreshUser = useCallback(async () => {
    try {
      const currentUser = await fetchCurrentUser();
      setUser(currentUser);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const logout = useCallback(async () => {
    try {
      await logoutUser();
    } finally {
      disconnectSocket();
      setUser(null);
      setOnboardingState(null);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        onboardingState,
        setUser,
        setOnboardingState,
        refreshUser,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
