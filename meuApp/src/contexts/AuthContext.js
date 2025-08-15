import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../services/api";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // opcional: mostrar splash screen

  useEffect(() => {
    // Carregar token ao iniciar o app
    async function loadUser() {
      const token = await AsyncStorage.getItem("token");
      if (token) {
        // Aqui você pode opcionalmente buscar os dados do usuário no backend
        // ou decodificar o token JWT
        setUser({ token }); 
      }
      setLoading(false);
    }
    loadUser();
  }, []);

  async function login(email, senha) {
    const res = await api.post("/login", { email, senha });
    if (res.data.token) {
      setUser(res.data.user);
      await AsyncStorage.setItem("token", res.data.token);
    }
  }

  async function logout() {
    setUser(null);
    await AsyncStorage.removeItem("token");
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {!loading && children} 
    </AuthContext.Provider>
  );
}
