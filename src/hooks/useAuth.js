// src/hooks/useAuth.js
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext.js'; // Importamos el contexto

export const useAuth = () => {
  return useContext(AuthContext);
};