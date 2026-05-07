import { createContext, useContext, useState, useCallback } from 'react';

// Stores the logged-in user's data (token, name, chefId) app-wide
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    // Rehydrate session from localStorage on page refresh
    const token  = localStorage.getItem('token');
    const name   = localStorage.getItem('name');
    const chefId = localStorage.getItem('chefId');
    const email  = localStorage.getItem('email');
    return token ? { token, name, chefId: Number(chefId), email } : null;
  });

  const login = useCallback((authData) => {
    // authData = { token, name, chefId, email } from the API
    localStorage.setItem('token',  authData.token);
    localStorage.setItem('name',   authData.name);
    localStorage.setItem('chefId', authData.chefId);
    localStorage.setItem('email',  authData.email);
    setUser(authData);
  }, []);

  const logout = useCallback(() => {
    localStorage.clear();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook – components call  const { user, login, logout } = useAuth();
export function useAuth() {
  return useContext(AuthContext);
}
