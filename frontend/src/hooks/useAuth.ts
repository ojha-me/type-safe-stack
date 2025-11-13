import { useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

interface JWTPayload {
  user_id: string;
  type: string;
  exp: number;
}

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (token) {
      try {
        const decoded = jwtDecode<JWTPayload>(token);
        if (decoded.exp * 1000 > Date.now()) {
          setIsAuthenticated(true);
          setUserId(decoded.user_id);
        } else {
          localStorage.removeItem('access_token');
        }
      } catch {
        localStorage.removeItem('access_token');
      }
    }
  }, []);

  const login = (token: string) => {
    localStorage.setItem('access_token', token);
    const decoded = jwtDecode<JWTPayload>(token);
    setIsAuthenticated(true);
    setUserId(decoded.user_id);
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    setIsAuthenticated(false);
    setUserId(null);
  };

  return { isAuthenticated, userId, login, logout };
};