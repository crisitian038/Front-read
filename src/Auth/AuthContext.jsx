import { createContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import api from "../api/api";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);

  // Inicializar token al cargar la app
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("usuario");

    if (storedToken) {
      try {
        const decoded = jwtDecode(storedToken);

        const userData = {
          email: decoded.sub,
          rol: decoded.rol,
        };

        setToken(storedToken);
        setUser(storedUser ? JSON.parse(storedUser) : userData);
        api.defaults.headers.common.Authorization = `Bearer ${storedToken}`;
      } catch (err) {
        console.error("❌ Token inválido:", err);
        localStorage.clear();
        setToken(null);
        setUser(null);
      }
    }

    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      const newToken = res.data.token || res.data;
      const usuario = res.data.usuario || {
        email: email,
        rol: res.data.rol,
      };

      const decoded = jwtDecode(newToken);

      const userData = {
        email: decoded.sub || email,
        rol: decoded.rol || usuario.rol,
      };

      setToken(newToken);
      setUser(userData);

      localStorage.setItem("token", newToken);
      localStorage.setItem("usuario", JSON.stringify(userData));

      api.defaults.headers.common.Authorization = `Bearer ${newToken}`;

      return userData;
    } catch (error) {
      console.error("❌ Error en login:", error);
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.clear();
    delete api.defaults.headers.common.Authorization;
  };

  const value = {
    user,
    token,
    login,
    logout,
    loading,
    isAuthenticated: !!token,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

